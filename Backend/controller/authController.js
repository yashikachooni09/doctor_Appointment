const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../model/User");
const Otp = require("../model/Otp");
const { sendOtp: sendOtpMail } = require("../utils/sendMail");

const key = process.env.SECRET_KEY;

// Helper Function: Calculate Age from DOB
const calculateAge = (dob) => {
  if (!dob) return "";
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

// ================= SIGNUP =================
exports.signup = async (req, res) => {
  try {
    const { name, email, password, dob, phone, address, gender, age } = req.body;

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ message: "User already exists" });

    const hashPassword = await bcrypt.hash(password, 10);

    // If DOB is given but age not given, calculate age
    const finalAge = dob && !age ? calculateAge(dob) : age;

    const newUser = new User({
      name,
      email,
      password: hashPassword,
      dob,
      age: finalAge,
      phone,
      address,
      gender,
    });

    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, key, { expiresIn: "1d" });
    res.status(201).json({ message: "User added successfully", token });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid Password" });

    const token = jwt.sign({ id: user._id }, key, { expiresIn: "7d" });
    res.status(200).json({
      message: "Login successfully",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        dob: user.dob,
        age: user.age,
        phone: user.phone,
        address: user.address,
        gender: user.gender,
        profileImage: user.profileImage
      }
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= SEND OTP =================
exports.sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const exist = await User.findOne({ email });
    if (!exist) return res.status(404).json({ message: "Email does not exist" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await new Otp({ email, otp, createdAt: new Date() }).save();

    await sendOtpMail(email, otp);
    res.status(200).json({ message: "OTP sent to mail" });
  } catch (error) {
    console.error("Send OTP Error:", error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

// ================= VERIFY OTP =================
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const validOtp = await Otp.findOne({ email }).sort({ createdAt: -1 });
    if (!validOtp) return res.status(400).json({ message: "OTP expired or not found" });

    if (String(validOtp.otp) !== String(otp)) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    res.status(200).json({ message: "OTP verified successfully" });
  } catch (error) {
    console.error("Verify OTP Error:", error);
    res.status(500).json({ message: "Error verifying OTP" });
  }
};

// ================= RESET PASSWORD =================
exports.resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const hashPassword = await bcrypt.hash(newPassword, 10);
    const updated = await User.findOneAndUpdate({ email }, { password: hashPassword });

    if (!updated) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    console.error("Reset Password Error:", error);
    res.status(500).json({ message: "Failed to reset password" });
  }
};

// ================= GET PROFILE =================
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("name email profileImage phone address gender dob age");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (error) {
    console.error("Get Profile Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= UPDATE PROFILE =================
exports.updateProfile = async (req, res) => {
  try {
    let updatedData = req.body;

    // If DOB is given but Age not given, auto calculate
    if (updatedData.dob && !updatedData.age) {
      updatedData.age = calculateAge(updatedData.dob);
    }

    const user = await User.findByIdAndUpdate(req.user.id, updatedData, {
      new: true,
      runValidators: true
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "Profile updated", user });
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
