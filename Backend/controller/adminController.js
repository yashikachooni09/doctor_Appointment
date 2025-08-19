const Doctor = require("../model/Doctor");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Appointment = require("../model/Appointment");


exports.addDoctor = async (req, res) => {
  try {
    // Step 1: Count existing doctors
    const doctorCount = await Doctor.countDocuments();

    // Step 2: Generate ID like "doc1", "doc2", etc.
    const doctorId = "doc" + (doctorCount + 1);

    // Step 3: Extract fields from request body
    const {
      name,
      email,
      password,
      image,
      speciality,
      experience,
      phoneNumber,
      about,
      available,
      fees,
      address
    } = req.body;

    // Step 4: Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
const imagePath = req.file
  ? `${req.protocol}://${req.get("host")}/uploads/doctor/${req.file.filename}`
  : null;

    // Step 5: Create new doctor object with hashed password
    const newDoctor = new Doctor({
      _id: doctorId,
      name,
      email,
      password: hashedPassword,
      image : imagePath,
      speciality,
      experience,
      phoneNumber,
      about,
      available,
      fees,
      address
    });

    // Step 6: Save to DB
    await newDoctor.save();
    res.status(201).json({ msg: "Doctor added", doctor: newDoctor });
  } catch (error) {
    console.error("Add Doctor Error:", error);
    res.status(500).json({ msg: "Error adding doctor", error });
  }
};
//admin login

exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      const token = jwt.sign(
        {
          role: "admin",
          email: email
        },
        process.env.SECRET_KEY,
        { expiresIn: "2d" }
      );

      return res.status(200).json({
        message: "Admin login successful",
        token: token
      });
    } else {
      return res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    console.error("Admin login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.AllDoctor = async (req, res) => {
  try {
    const doctors = await Doctor.find().select("-password"); 
    res.status(200).json({ doctors });
  } catch (error) {
    console.error("Error fetching doctors:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.totalDoctor = async (req, res) => {
  try {
    const total = await Doctor.countDocuments();
    res.status(200).json({ total }); // ✅ Corrected key name
  } catch (error) {
    console.error("Error fetching doctors:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.allApointmnet =  async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("user", "name profileImage phone")
      .populate("doctor", "name image fees speciality");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch appointments" });
  }
}

exports.getTodayAppointment = async (req, res) => {
  try {
    // 1. Date calculate karo
    const now = new Date();
    const today = now.getFullYear() + "-" + 
      String(now.getMonth() + 1).padStart(2, '0') + "-" + 
      String(now.getDate()).padStart(2, '0');

    // 2. Appointments fetch karo doctor details ke saath
    const appointments = await Appointment.find({ date: today })
      .populate("doctor", "name image")
      .sort({ createdAt: -1 });

    // 3. Base URL define karo (jo aapke images ka path hai)
    const baseUrl = "http://localhost:3005/uploads/doctors/";

    // 4. Har appointment ke doctor image ke aage full URL lagao
    appointments.forEach(app => {
      if (app.doctor && app.doctor.image) {
        app.doctor.image = baseUrl + app.doctor.image;
      }
    });

    // 5. Response bhejo
    res.json(appointments);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch today's appointments" });
  }
};


exports.availableDoctors =  async (req, res) => {
  const { approved } = req.body;
  await Doctor.findByIdAndUpdate(req.params.id, { isApproved: approved });
  res.json({ success: true });
}
