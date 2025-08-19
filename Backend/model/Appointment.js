const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  doctor: {
  type: String,
    ref: "doctor",
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  date: { type: String, required: true },
  time: { type: String, required: true },
  amount : {type:Number },
  paymentType: { type: String, enum: ["Cash", "Online"], default: "Cash" }, 
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);
