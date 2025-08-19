const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const {
  signup,
  login,
  sendOtp,
  verifyOtp,
  resetPassword,
  getProfile,
  updateProfile
} = require("../controller/authController");

// Auth routes
router.post("/signup", signup);
router.post("/login", login);
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/reset-password", resetPassword);

// Profile routes
router.get("/profile", authMiddleware, getProfile);
router.put("/update-profile", authMiddleware, updateProfile);

module.exports = router;
