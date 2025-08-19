const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const doctorController = require("../controller/adminController");
const authMiddleware = require("../middleware/auth");

router.post("/add-doctor", upload.single("image"), doctorController.addDoctor);
router.post("/login",doctorController.adminLogin);
router.get ("/doctor-list",doctorController.AllDoctor);
router.get("/dashboard", authMiddleware, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Only for admins." });
  }
  res.json({ message: "Welcome Admin!" });
});

router.get("/total-Doctor",doctorController.totalDoctor);
router.get("/all",doctorController.allApointmnet);
router.get("/today-appointments", doctorController.getTodayAppointment);

router.put("/doctor-approve/:id",doctorController.availableDoctors);
module.exports = router;
