const trimTrailingSlash = (value) => value.replace(/\/$/, "");

export const API_BASE_URL = trimTrailingSlash(
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1"
);
export const FLASK_API_BASE_URL = trimTrailingSlash(
  import.meta.env.VITE_FLASK_API_BASE_URL || "http://127.0.0.1:5000"
);

export const USER_API_END_POINT = `${API_BASE_URL}/user`;
export const REPORT_API_END_POINT = `${API_BASE_URL}/report`;
export const CONTACT_API_END_POINT = `${API_BASE_URL}/contact`;
export const JOB_API_END_POINT = `${API_BASE_URL}/job`;
export const APPLICATION_API_END_POINT = `${API_BASE_URL}/application`;
export const COMPANY_API_END_POINT = `${API_BASE_URL}/company`;
