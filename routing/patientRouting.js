const express = require("express");
const router = express.Router();

const verifyUser = require("../middleware/auth");
const Appointment = require("../model/UserAppointmentModel");

router.get("/last-checkup", verifyUser, async (req, res) => {
  try {
    const data = await Appointment.findOne({
      patientNumber: req.user.phone 
    })
      .sort({ createdAt: -1 })
      .populate("doctor", "name");

    res.json(data);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/history", verifyUser, async (req, res) => {
  try {
    const data = await Appointment.find({
      patientNumber: req.user.phone // ✅ FIX
    })
      .sort({ createdAt: -1 })
      .populate("doctor", "name");

    res.json(data);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;