const express = require("express")
const router = express.Router();
const doctor = require("../controller/doctorController");
const auth = require("../middleware/auth");

router.get("/all-doctors", doctor.getAllDoctor);
router.get("/:doctorId", auth, doctor.getDoctorById);

// router.get("/appointment",auth,doctor.getAppointments);
router.post("/login",doctor.doctorLogin);
// router.get("/:doctorId", auth, doctor.getDoctorById);
router.put("/:doctorId", auth, doctor.updateDoctor);
router.get("/earnings/:id/", doctor.totalEarnings);
router.get("/appointment/today/:id",doctor.getTodayAppointment);
router.get("/profile",auth,doctor.getProfile);
// router.get("/appointments/pending/:doctorId",doctor.pendingAppointments);
// router.get("/appointments/pending", auth, doctor.pendingAppointments);
router.get("/appointments/pending", auth, doctor.pendingAppointments);

module.exports = router;