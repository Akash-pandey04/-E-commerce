import express from "express";
import { registerUser, loginUser, getUserMe, getUserProfile, logoutUser, verifyOTP, forgotPassword, resetPassword, updateUserProfile, subscribeUser } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRegister, validateLogin } from "../middleware/validationMiddleware.js";

const router = express.Router();

router.post("/register", validateRegister, registerUser);
router.post("/login", validateLogin, loginUser);
router.post("/verify-otp", verifyOTP);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/me", protect, getUserMe);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);
router.post("/subscribe", subscribeUser);
router.post("/logout", logoutUser);

export default router;
