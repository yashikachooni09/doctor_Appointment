// routes/uploadRoute.js

const express = require("express");
const multer = require('multer');
const path = require('path');
const authMiddleware = require("../middleware/auth");
const User = require("../model/User");
const router = express.Router();

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (['.jpg', '.jpeg', '.png'].includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only images are allowed'), false);
  }
};

const upload = multer({ storage, fileFilter });

router.post("/upload-profile-image", authMiddleware, upload.single("image"), async (req, res) => {
  try {
    const imageURL = `http://localhost:3005/uploads/${req.file.filename}`;
    await User.findByIdAndUpdate(req.user.id, { profileImage: imageURL });
    res.json({ message: 'Image uploaded', imageURL });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
