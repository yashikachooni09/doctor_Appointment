const express = require("express");
const router = express.Router();
// const { bookAppointment, getBookedSlots } = require("../controller/appointmentController");
const appointmentController = require("../controller/appointmentController")
router.post("/appointment", appointmentController.bookAppointment);
router.get("/doctor/:id/slots", appointmentController.getBookedSlots);
router.get("/doctor/:id", appointmentController.getDoctorById);
router.get("/user/:userId", appointmentController.getAppointmentsByUser);
// router.delete("/:id",appointmentController.deleteAppointment);
// 👇 Update this route
router.put("/cancel/:id",appointmentController.cancelAppointment);

router.put("/update-status", appointmentController.markAppointmentAsPaid);
router.get("/total-appointments", appointmentController.totalAppointments);
router.put("/mark-cash-paid", appointmentController.markAppointmentAsCashPaid);
router.put("/confirm-appointment", appointmentController.confirmAppointment);

module.exports = router;


