const express = require("express");
const router = express.Router();

const UserAppointment = require("../model/UserAppointmentModel");
const verifyUser = require("../middleware/auth");

router.get("/user-appointment", verifyUser, async (req, res) => {
  try {
    const data = await UserAppointment.find({ user: req.user.id })
      .populate({
        path: "appointment",
        populate: [
          { path: "patient", select: "name" },
          { path: "doctor", select: "name" }
        ]
      });

    res.status(200).json(data);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ================= ADD =================
router.post("/user-appointment", verifyUser, async (req, res) => {
  try {
    const newData = new UserAppointment({
      user: req.user.id,
      appointment: req.body.appointment
    });

    const result = await newData.save();

    res.status(201).json({
      message: "User appointment created",
      data: result
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



module.exports = router;