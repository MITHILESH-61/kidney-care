import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../model/user.model.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s-]{7,19}$/;

const normalizeEmail = (email = "") => email.trim().toLowerCase();

const sanitizeUser = (user) => ({
  _id: user._id,
  fullname: user.fullname,
  email: user.email,
  phone: user.phone,
});

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
});

const createToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
  }

  return jwt.sign(
    {
      userId: user._id.toString(),
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
};

const validateAuthPayload = ({
  fullname,
  email,
  phone,
  password,
  confirmPassword,
  requireNameAndPhone,
}) => {
  if (requireNameAndPhone && !fullname) {
    return "Full name is required";
  }

  if (!email) {
    return "Email is required";
  }

  if (!EMAIL_REGEX.test(email)) {
    return "Please enter a valid email address";
  }

  if (requireNameAndPhone && !phone) {
    return "Phone number is required";
  }

  if (requireNameAndPhone && !PHONE_REGEX.test(phone)) {
    return "Please enter a valid phone number";
  }

  if (!password) {
    return "Password is required";
  }

  if (requireNameAndPhone && password.length < 8) {
    return "Password must be at least 8 characters";
  }

  if (confirmPassword !== undefined && password !== confirmPassword) {
    return "Passwords do not match";
  }

  return null;
};

export const register = async (req, res) => {
  try {
    const fullname = String(req.body.fullname || "").trim();
    const email = normalizeEmail(String(req.body.email || ""));
    const phone = String(req.body.phoneNumber || req.body.phone || "").trim();
    const password =
      typeof req.body.password === "string" ? req.body.password : "";
    const confirmPassword =
      req.body.confirmPassword === undefined
        ? undefined
        : String(req.body.confirmPassword);

    const validationError = validateAuthPayload({
      fullname,
      email,
      phone,
      password,
      confirmPassword,
      requireNameAndPhone: true,
    });

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { phone }],
    }).lean();

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          existingUser.email === email
            ? "Email already registered"
            : "Phone number already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      fullname,
      email,
      phone,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("Registration error:", error);

    if (error.code === 11000) {
      const duplicateKey = Object.keys(error.keyPattern || {})[0] || "field";
      const label = duplicateKey === "email" ? "Email" : "Phone number";

      return res.status(409).json({
        success: false,
        message: `${label} already registered`,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error during registration",
    });
  }
};

export const login = async (req, res) => {
  try {
    const email = normalizeEmail(String(req.body.email || ""));
    const password =
      typeof req.body.password === "string" ? req.body.password : "";

    const validationError = validateAuthPayload({
      email,
      password,
      requireNameAndPhone: false,
    });

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = createToken(user);

    return res
      .status(200)
      .cookie("token", token, {
        ...cookieOptions(),
        maxAge: 24 * 60 * 60 * 1000,
      })
      .json({
        success: true,
        message: "Login successful",
        token,
        user: sanitizeUser(user),
      });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while loading user",
    });
  }
};

export const logout = async (req, res) => {
  try {
    return res
      .status(200)
      .clearCookie("token", cookieOptions())
      .json({
        success: true,
        message: "Logout successful",
      });
  } catch (error) {
    console.error("Logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { fullname, email, phone, bio, skills } = req.body;
    const userId = req.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (email) {
      const normalizedEmail = normalizeEmail(email);

      if (!EMAIL_REGEX.test(normalizedEmail)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid email address",
        });
      }

      const existingEmail = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: userId },
      }).lean();

      if (existingEmail) {
        return res.status(409).json({
          success: false,
          message: "Email already registered",
        });
      }

      user.email = normalizedEmail;
    }

    if (phone) {
      const trimmedPhone = String(phone).trim();

      if (!PHONE_REGEX.test(trimmedPhone)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid phone number",
        });
      }

      const existingPhone = await User.findOne({
        phone: trimmedPhone,
        _id: { $ne: userId },
      }).lean();

      if (existingPhone) {
        return res.status(409).json({
          success: false,
          message: "Phone number already registered",
        });
      }

      user.phone = trimmedPhone;
    }

    if (fullname) {
      user.fullname = String(fullname).trim();
    }

    if (bio || skills || req.file) {
      user.profile = user.profile || {};
    }

    if (bio) {
      user.profile.bio = String(bio).trim();
    }

    if (skills) {
      user.profile.skills = String(skills)
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);
    }

    if (req.file) {
      const fileUri = getDataUri(req.file);

      if (fileUri?.content) {
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
          folder: "profiles",
        });

        user.profile.avatar = {
          public_id: cloudResponse.public_id,
          url: cloudResponse.secure_url,
        };
      }
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("Update profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
