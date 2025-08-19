require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoute = require("./routes/authRoutes");
const uploadRoute = require("./routes/upload");
// const connectCloudinary  = require("./config/cloudniary.js");
const adminRoute = require("./routes/adminRoutes.js");
const appointment = require("./routes/appointmentRoutes.js");
const paymentRoutes = require("./routes/paymentRoutes.js");
const doctorRoutes = require("./routes/doctorRoutes.js");
const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
}));
app.use(express.json());

connectDB();
// connectCloudinary();

app.use("/", authRoute);
app.use("/uploads", express.static("uploads"));
app.use("/", uploadRoute);
app.use("/admin",adminRoute);
app.use("/book",appointment);
app.use("/payment",paymentRoutes);
app.use("/doctor",doctorRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
