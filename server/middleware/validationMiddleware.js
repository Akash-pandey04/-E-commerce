import ApiError from "../utils/ApiError.js";

/**
 * Middleware for validating registration and login input fields.
 */

// Email regex helper
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRegister = (req, res, next) => {
  const { name, lastName, email, password, phone } = req.body;

  if (!email) {
    return res.status(400).json(new ApiError(400, "Email is required."));
  }
  if (!isValidEmail(email)) {
    return res.status(400).json(new ApiError(400, "Invalid email format."));
  }
  if (!password) {
    return res.status(400).json(new ApiError(400, "Password is required."));
  }
  if (password.length < 8) {
    return res.status(400).json(new ApiError(400, "Password must be at least 8 characters."));
  }
  if (!name || name.trim() === "") {
    return res.status(400).json(new ApiError(400, "Name is required."));
  }
  if (!lastName || lastName.trim() === "") {
    return res.status(400).json(new ApiError(400, "Last name is required."));
  }
  if (!phone) {
    return res.status(400).json(new ApiError(400, "Phone number is required."));
  }
  const phoneRegex = /^\+91\s?\d{10}$/;
  if (!phoneRegex.test(phone)) {
    return res.status(400).json(new ApiError(400, "Phone number must start with +91 followed by 10 digits."));
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email) {
    return res.status(400).json(new ApiError(400, "Email is required."));
  }
  if (!isValidEmail(email)) {
    return res.status(400).json(new ApiError(400, "Invalid email format."));
  }
  if (!password) {
    return res.status(400).json(new ApiError(400, "Password is required."));
  }

  next();
};
