const Razorpay = require("razorpay");
const Appointment = require("../model/Appointment");
const Doctor = require("../model/Doctor");

const razorpayInstance = new Razorpay({
key_id : process.env.RAZORPAY_KEY_ID,
key_secret : process.env.RAZORPAY_KEY_SECRET
})

exports.createOrder = async (req, res) => {
  try {
    const { id } = req.body;

    const appointmentData = await Appointment.findById(id);

    if (!appointmentData || appointmentData.cancelled) {
      return res.json({ success: false, message: "Appointment not found or cancelled" });
    }

    const doctorData = await Doctor.findById(appointmentData.doctor);

    if (!doctorData || !doctorData.fees) {
      return res.json({ success: false, message: "Doctor not found or fees missing" });
    }

    const options = {
      amount: doctorData.fees * 100,
      currency: process.env.CURRENCY || "INR",
      receipt: id,
    };

    const order = await razorpayInstance.orders.create(options);
    res.json({ success: true, order });
  } catch (error) {
    console.error("Error occurred:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
