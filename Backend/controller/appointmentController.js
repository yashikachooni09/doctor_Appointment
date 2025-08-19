const Appointment = require("../model/Appointment");
const Doctor = require("../model/Doctor");
const { sendReminder } = require("../utils/sendReminder"); 

// Book Appointment — only if doctor exists
// exports.bookAppointment = async (req, res) => {
//   try {
//     const { doctor, user, date, time } = req.body;

//     if (!user || !doctor || !date || !time) {
//       return res.status(400).json({ msg: "Missing required fields" });
//     }

//     // ✅ Check if doctor exists in DB
//     const doctorExists = await Doctor.findById(doctor);
//     if (!doctorExists) {
//       return res.status(404).json({ msg: "Doctor not found" });
//     }

//     // ✅ Slot already booked check
//     const alreadyBooked = await Appointment.findOne({ doctor, date, time });
//     if (alreadyBooked) {
//       return res.status(400).json({ msg: "Slot already booked" });
//     }

//     // ✅ Book appointment
//     const appointment = await Appointment.create({
//       user,
//       doctor,
//       date,
//       time,
//       status: "pending",
//     });

//     return res.status(201).json({ msg: "Appointment booked successfully", appointment });

//   } catch (err) {
//     console.error("Error booking appointment:", err);
//     return res.status(500).json({ msg: "Server error" });
//   }
// };

// ✅ Book Appointment
exports.bookAppointment = async (req, res) => {
  try {
    const { doctor, user, date, time } = req.body;

    if (!user || !doctor || !date || !time) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    const doctorExists = await Doctor.findById(doctor);
    if (!doctorExists) {
      return res.status(404).json({ msg: "Doctor not found" });
    }

    const alreadyBooked = await Appointment.findOne({ doctor, date, time });
    if (alreadyBooked) {
      return res.status(400).json({ msg: "Slot already booked" });
    }

    // ✅ Set paymentType: null initially
    const appointment = await Appointment.create({
      user,
      doctor,
      date,
      time,
      status: "pending",
      paymentType: null, // 👈 Explicitly set to null
    });

    return res.status(201).json({ 
      msg: "Appointment booked successfully", 
      appointment 
    });

  } catch (err) {
    console.error("Error booking appointment:", err);
    return res.status(500).json({ msg: "Server error" });
  }
};
// Get booked slots by doctor and date
exports.getBookedSlots = async (req, res) => {
  try {
    const doctorId = req.params.id;
    const date = req.query.date;

    if (!date) {
      return res.status(400).json({ msg: "Date is required as query param" });
    }

    // ✅ Check if doctor exists
    const doctorExists = await Doctor.findById(doctorId);
    if (!doctorExists) {
      return res.status(404).json({ msg: "Doctor not found" });
    }

    const appointments = await Appointment.find({ doctor: doctorId, date });
    const bookedSlots = appointments.map(app => app.time);

    return res.status(200).json({ bookedSlots });

  } catch (error) {
    console.error("Error fetching booked slots:", error);
    return res.status(500).json({ msg: "Server error" });
  }
};

// Get Doctor by ID
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ msg: "Doctor not found" });
    }
    return res.status(200).json({ doctor });
  } catch (error) {
    console.error("Error fetching doctor:", error.message);
    return res.status(500).json({ msg: "Server error" });
  }
};

// ✅ Get all appointments for a specific user
exports.getAppointmentsByUser = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Get appointments for this user
    const appointments = await Appointment.find({ user: userId });

    // Get all doctors
    const doctors = await Doctor.find();

    // Match and merge doctor data manually
    const result = appointments.map((app) => {
      const doctorDetails = doctors.find(
        (doc) => String(doc._id) === String(app.doctor)
      );

      return {
        ...app.toObject(),
        doctor: doctorDetails || null,
      };
    });

    return res.status(200).json(result);
  } catch (error) {
    console.error("Error fetching user appointments:", error);
    return res.status(500).json({ msg: "Server error" });
  }
};


// 👇 Rename from deleteAppointment to cancelAppointment
exports.cancelAppointment = async (req, res) => {
  try {
    // Update appointment status to cancelled and populate user & doctor
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    ).populate("user").populate("doctor"); // populate for email

    if (!updated) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Send cancellation email to patient
    await sendReminder(
      updated.user.email,
      updated.user.name,
      updated.doctor.name,
      updated.date,
      updated.time,
      "cancelled" // indicate this is a cancellation
    );

    res.json({ message: "Appointment cancelled successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Update status to "confirmed" after payment
// exports.markAppointmentAsPaid = async (req, res) => {
//   try {
//     const { id } = req.body;

//     const updated = await Appointment.findByIdAndUpdate(
//       id,
//       { status: 'confirmed' },
//       { new: true }
//     );

//     if (!updated) {
//       return res.status(404).json({ success: false, message: "Appointment not found" });
//     }

//     res.json({ success: true, appointment: updated });
//   } catch (err) {
//     console.error("Error in updating appointment status:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };


exports.markAppointmentAsPaid = async (req, res) => {
  try {
    const { id } = req.body;

    const updated = await Appointment.findByIdAndUpdate(
      id,
      { paymentType: "Online" }, // only mark payment done
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }

    res.json({ success: true, appointment: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};



exports.markAppointmentAsCashPaid = async (req, res) => {
  try {
    const { id } = req.body;

    const updated = await Appointment.findByIdAndUpdate(
      id,
      { paymentType: "Cash" }, // mark as cash paid
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }

    res.json({ success: true, appointment: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


exports.totalAppointments = async (req, res) => {
  try {
    const total = await Appointment.countDocuments();
    res.status(200).json({ total });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.confirmAppointment = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) return res.status(400).json({ message: "Appointment ID is required" });

    const updated = await Appointment.findByIdAndUpdate(
      id,
      { status: "confirmed" },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Appointment not found" });

    res.json({ message: "Appointment confirmed", appointment: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

