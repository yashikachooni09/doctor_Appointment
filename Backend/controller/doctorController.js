const Appointment = require("../model/Appointment");
const Doctor = require("../model/Doctor");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Doctor Login
exports.doctorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const doctor = await Doctor.findOne({ email });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { _id: doctor._id.toString(), role: "doctor" },
      process.env.SECRET_KEY,
      { expiresIn: "7d" }
    );

res.json({
  message: "Login successful",
  token,
  doctor: {
    _id: doctor._id,
    name: doctor.name,
    email: doctor.email,
image: doctor.image ? `${process.env.BASE_URL}/uploads/doctor/${doctor.image}` : null,
    speciality: doctor.speciality,
    experience: doctor.experience,
    phoneNumber: doctor.phoneNumber
  }
});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Doctor's own appointments
exports.getAppointments = async (req, res) => {
  try {
    if (req.user.role !== "doctor") {
      return res.status(403).json({ message: "Access denied" });
    }

    const appointments = await Appointment.find({ doctor: req.user._id })
      .populate("user", "name phone age profileImage") // Patient info
      .sort({ date: -1 });

    res.status(200).json(appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Example: Express.js
// exports.getProfile = async (req, res) => {
//   try {
//     const token = req.headers.authorization?.split(" ")[1];
//     const decoded = jwt.verify(token, process.env.SECRET_KEY);

//     const doctor = await Doctor.findById(decoded._id);
//     if (!doctor) return res.status(404).json({ message: "Doctor not found" });

//     res.json({
//       _id: doctor._id,
//       name: doctor.name,
//       email: doctor.email,
//        image: doctor.image
//       ? `${process.env.BASE_URL}/${doctor.image}`  // full path
//       : null,  // <-- make sure this is sent
//       speciality: doctor.speciality,
//       experience: doctor.experience,
//       phoneNumber: doctor.phoneNumber,
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// Get logged-in doctor's profile
exports.getProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.user._id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    res.json({
      _id: doctor._id,
      name: doctor.name,
      email: doctor.email,
      image: doctor.image ,
      speciality: doctor.speciality,
      experience: doctor.experience,
      phoneNumber: doctor.phoneNumber,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.doctorId);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json({ doctor });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateDoctor = async (req, res) => {
  try {
    const updates = req.body;
    // optionally exclude password if empty or hash it here
    if (updates.password === "") delete updates.password;

    // If password update needed, hash it before saving (bcrypt or similar)
    if (updates.password) {
      const bcrypt = require("bcrypt");
      const salt = await bcrypt.genSalt(10);
      updates.password = await bcrypt.hash(updates.password, salt);
    }

    const doctor = await Doctor.findByIdAndUpdate(req.params.doctorId, updates, {
      new: true,
    });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json({ doctor, message: "Doctor profile updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.totalEarnings = async (req, res) => {
  try {
    const doctorId = req.params.id;

    // Fetch doctor fees
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    // Count confirmed appointments
    const appointments = await Appointment.find({ doctor: doctorId, status: "confirmed" });

    // Total earning = number of appointments * doctor fees
    const totalEarnings = appointments.length * doctor.fees;

    res.json({ totalEarnings, totalAppointments: appointments.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTodayAppointment = async (req, res) => {
  try {
    const doctorId = req.params.id;
    const todayStr = new Date().toISOString().split("T")[0]; // "2025-08-14"

    const appointments = await Appointment.find({
      doctor: doctorId,
      date: todayStr, // match string
      status: "confirmed"
    }).populate("user", "name email");

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Example backend route
exports.pendingAppointments =  async (req, res) => {
  try {
    const doctorId = req.user._id; // token se doctor ID

    const pendingAppointments = await Appointment.find({
      doctor: doctorId,
      status: "pending"
    }).populate("user");

    res.json({
      totalPending: pendingAppointments.length,
      appointments: pendingAppointments
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


exports.getAllDoctor =  async (req, res) => {
  try {
    const doctors = await Doctor.find({ isApproved: true }); // fetch all doctors from DB
    res.status(200).json(doctors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}