import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { USER_API_END_POINT } from "../utils/constant";

const AuthContext = createContext(null);
const USER_STORAGE_KEY = "user";
const TOKEN_STORAGE_KEY = "token";

const safeJsonParse = (value) => {
  try {
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

const decodeJwtPayload = (token) => {
  const payload = token.split(".")[1];

  if (!payload) {
    return null;
  }

  const normalizedPayload = payload
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(payload.length / 4) * 4, "=");
  const decodedPayload = atob(normalizedPayload);

  return JSON.parse(decodedPayload);
};

const isTokenExpired = (token) => {
  try {
    const payload = decodeJwtPayload(token);

    if (!payload?.exp) {
      return true;
    }

    return payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
};

const readStoredAuth = () => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  const user = safeJsonParse(localStorage.getItem(USER_STORAGE_KEY));

  if (!token || !user || isTokenExpired(token)) {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);

    return { user: null, token: null };
  }

  return { user, token };
};

export const AuthProvider = ({ children }) => {
  const initialAuth = readStoredAuth();
  const [user, setUser] = useState(initialAuth.user);
  const [token, setToken] = useState(initialAuth.token);
  const [authLoading, setAuthLoading] = useState(Boolean(initialAuth.token));

  const clearAuthState = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }, []);

  const loginUser = useCallback((userData, authToken) => {
    if (!userData || !authToken || isTokenExpired(authToken)) {
      clearAuthState();
      return;
    }

    setUser(userData);
    setToken(authToken);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    localStorage.setItem(TOKEN_STORAGE_KEY, authToken);
  }, [clearAuthState]);

  const logoutUser = useCallback(
    async ({ skipApi = false } = {}) => {
      const currentToken = localStorage.getItem(TOKEN_STORAGE_KEY);

      try {
        if (!skipApi) {
          await fetch(`${USER_API_END_POINT}/logout`, {
            method: "POST",
            headers: currentToken
              ? { Authorization: `Bearer ${currentToken}` }
              : undefined,
            credentials: "include",
          });
        }
      } catch (error) {
        console.error("Logout request failed:", error);
      } finally {
        clearAuthState();
      }
    },
    [clearAuthState]
  );

  const getAuthHeaders = useCallback(() => {
    const currentToken = localStorage.getItem(TOKEN_STORAGE_KEY);

    return currentToken ? { Authorization: `Bearer ${currentToken}` } : {};
  }, []);

  useEffect(() => {
    if (!token) {
      setAuthLoading(false);
      return;
    }

    let isMounted = true;

    const verifyStoredToken = async () => {
      if (isTokenExpired(token)) {
        clearAuthState();
        setAuthLoading(false);
        return;
      }

      try {
        const res = await fetch(`${USER_API_END_POINT}/me`, {
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
        });
        const data = await res.json().catch(() => ({}));

        if (!isMounted) {
          return;
        }

        if (res.ok && data.success && data.user) {
          setUser(data.user);
          localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
        } else {
          clearAuthState();
        }
      } catch (error) {
        console.error("Auth verification failed:", error);
        clearAuthState();
      } finally {
        if (isMounted) {
          setAuthLoading(false);
        }
      }
    };

    verifyStoredToken();

    return () => {
      isMounted = false;
    };
  }, [clearAuthState, token]);

  const value = useMemo(
    () => ({
      user,
      token,
      authLoading,
      isAuthenticated: Boolean(user && token && !isTokenExpired(token)),
      loginUser,
      logoutUser,
      getAuthHeaders,
    }),
    [authLoading, getAuthHeaders, loginUser, logoutUser, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
