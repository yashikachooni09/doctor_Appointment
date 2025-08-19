const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // e.g., 'doc1'
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true },
  degree : {type:String,requires:true},
  password: { type: String, required: true },
  image: { type: String },
  isApproved: {
  type: Boolean,
  default: false
},
  speciality: { type: String, required: true },
  experience: { type: Number, required: true },
  phoneNumber : {type:Number,required :true},
  about: { type: String, required: true },
  available: { type: Boolean, default: true },
  fees: { type: Number, required: true },
  address: { type: String, required: true }
}, { timestamps: true });

const Doctor = mongoose.models.doctor || mongoose.model("doctor", doctorSchema);
module.exports = Doctor;
