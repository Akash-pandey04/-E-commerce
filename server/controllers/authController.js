import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { sendOTPEmail, sendSubscriptionEmail } from "../utils/emailService.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res, next) => {
  const { name, lastName, email, password, phone } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      if (userExists.isVerified) {
        throw new ApiError(409, "An account with this email already exists. Please sign in instead.");
      } else {
        // If unverified user exists, remove them to re-register
        await User.deleteOne({ email });
      }
    }

    // First user registered can be admin for convenience
    const isFirstUser = (await User.countDocuments({})) === 0;

    // Generate random 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

    const user = await User.create({
      name,
      lastName,
      email,
      password,
      phone,
      isAdmin: isFirstUser,
      isVerified: false,
      otp,
      otpExpires,
    });

    if (user) {
      await sendOTPEmail(email, otp, "register");

      res.status(200).json(
        new ApiResponse(
          200,
          {
            requiresVerification: true,
            email: user.email,
          },
          "OTP sent to your email. Please verify to complete registration."
        )
      );
    } else {
      throw new ApiError(400, "Invalid user data");
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      throw new ApiError(404, "No account found with this email. Please create a new account.");
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new ApiError(401, "Incorrect password. Please try again.");
    }

    if (!user.isVerified) {
      // Generate new OTP, save and log it
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      user.otp = otp;
      user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
      await user.save();

      console.log(`\n========================================`);
      console.log(`[OTP EMAIL SIMULATION - LOGIN RESEND]`);
      console.log(`To: ${email}`);
      console.log(`Subject: Verify your email - MODERNO`);
      console.log(`Your 6-digit OTP verification code is: ${otp}`);
      console.log(`========================================\n`);

      return res.status(200).json(
        new ApiResponse(
          200,
          {
            requiresVerification: true,
            email: user.email,
          },
          "Please verify your email. An OTP has been sent."
        )
      );
    }

    res.status(200).json(
      new ApiResponse(
        200,
        {
          _id: user._id,
          name: user.name,
          lastName: user.lastName,
          email: user.email,
          phone: user.phone,
          isAdmin: user.isAdmin,
          address: user.address,
          token: generateToken(user._id),
        },
        "Login successful. Welcome back!"
      )
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Verify OTP code
// @route   POST /api/auth/verify-otp
// @access  Public
export const verifyOTP = async (req, res, next) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    if (user.isVerified) {
      throw new ApiError(400, "User is already verified");
    }

    if (user.otp !== otp || new Date() > user.otpExpires) {
      throw new ApiError(400, "Invalid or expired OTP");
    }

    // Mark as verified and clear OTP info
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.status(200).json(
      new ApiResponse(
        200,
        {
          _id: user._id,
          name: user.name,
          lastName: user.lastName,
          email: user.email,
          phone: user.phone,
          isAdmin: user.isAdmin,
          address: user.address,
          token: generateToken(user._id),
        },
        "Email verified and registration completed successfully."
      )
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user (me)
// @route   GET /api/auth/me
// @access  Private
export const getUserMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.status(200).json(
        new ApiResponse(
          200,
          {
            _id: user._id,
            name: user.name,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            isAdmin: user.isAdmin,
            address: user.address,
          },
          "User profile fetched successfully."
        )
      );
    } else {
      throw new ApiError(404, "User not found");
    }
  } catch (error) {
    next(error);
  }
};

export const getUserProfile = getUserMe;

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Public
export const logoutUser = async (req, res, next) => {
  try {
    res.status(200).json(
      new ApiResponse(200, {}, "Logout successful.")
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Request forgot password OTP
// @route   POST /api/auth/forgot-password
// @access  Public
export const forgotPassword = async (req, res, next) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      throw new ApiError(404, "No account found with this email.");
    }

    // Generate random 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await user.save();

    // Simulate sending OTP
    console.log(`\n========================================`);
    console.log(`[OTP EMAIL SIMULATION - FORGOT PASSWORD]`);
    console.log(`To: ${email}`);
    console.log(`Subject: Reset your password - MODERNO`);
    console.log(`Your 6-digit OTP verification code is: ${otp}`);
    console.log(`========================================\n`);

    res.status(200).json(
      new ApiResponse(
        200,
        { email },
        "Reset OTP code has been sent to your email."
      )
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Reset password using OTP
// @route   POST /api/auth/reset-password
// @access  Public
export const resetPassword = async (req, res, next) => {
  const { email, otp, newPassword } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    if (user.otp !== otp || new Date() > user.otpExpires) {
      throw new ApiError(400, "Invalid or expired OTP");
    }

    // Update password and clear OTP
    user.password = newPassword;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.status(200).json(
      new ApiResponse(
        200,
        {},
        "Password has been reset successfully. Please log in with your new password."
      )
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name || user.name;
      user.lastName = req.body.lastName || user.lastName;
      user.phone = req.body.phone || user.phone;
      
      if (req.body.password) {
        user.password = req.body.password;
      }
      
      if (req.body.address) {
        user.address = {
          firstName: req.body.address.firstName || (user.address && user.address.firstName) || "",
          lastName: req.body.address.lastName || (user.address && user.address.lastName) || "",
          phone: req.body.address.phone || (user.address && user.address.phone) || "",
          address: req.body.address.address || (user.address && user.address.address) || "",
          city: req.body.address.city || (user.address && user.address.city) || "",
          state: req.body.address.state || (user.address && user.address.state) || "",
          zipCode: req.body.address.zipCode || (user.address && user.address.zipCode) || "",
        };
      }

      const updatedUser = await user.save();

      res.status(200).json(
        new ApiResponse(
          200,
          {
            _id: updatedUser._id,
            name: updatedUser.name,
            lastName: updatedUser.lastName,
            email: updatedUser.email,
            phone: updatedUser.phone,
            isAdmin: updatedUser.isAdmin,
            address: updatedUser.address,
          },
          "Profile updated successfully."
        )
      );
    } else {
      throw new ApiError(404, "User not found");
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Subscribe to newsletter
// @route   POST /api/auth/subscribe
// @access  Public
export const subscribeUser = async (req, res, next) => {
  const { email } = req.body;

  try {
    if (!email) {
      throw new ApiError(400, "Email is required");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new ApiError(400, "Invalid email format");
    }

    await sendSubscriptionEmail(email);

    res.status(200).json(
      new ApiResponse(200, {}, "Thank you for subscribing! A welcome email has been sent.")
    );
  } catch (error) {
    next(error);
  }
};

