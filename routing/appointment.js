const express = require("express");
const appoinmentRouter = express.Router();

const Appointment = require("../model/appointmentModel");
const verifyUser = require("../middleware/auth");
const allowRoles = require("../middleware/role");


appoinmentRouter.post("/appointment", async (req, res) => {
  try {
    const {
      treatment,
      subTreatment,
      location,
      doctor,
      patientName,
      patientNumber,
      message
    } = req.body;

    if (!patientName || !patientNumber || !doctor) {
      return res.status(400).json({
        message: "Patient name, phone and doctor are required"
      });
    }

    const newAppointment = new Appointment({
      treatment,
      subTreatment,
      location,
      doctor,
      patientName,
      patientNumber,
      message,
      status: "pending"
    });

    const result = await newAppointment.save();

    res.status(201).json({
      message: "Appointment booked successfully",
      data: result
    });

  } catch (error) {
    console.error("CREATE ERROR:", error);
    res.status(500).json({
      message: "Failed to save appointment",
      error: error.message
    });
  }
});


appoinmentRouter.get("/appointment", verifyUser, async (req, res) => {
  try {
    const data = await Appointment.find({ doctor: req.user.id })
      .populate("doctor", "name");

    res.status(200).json(data);

  } catch (error) {
    console.error("GET ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});


appoinmentRouter.get(
  "/appointment/all",
  verifyUser,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const data = await Appointment.find()
        .populate("doctor", "name");

      res.status(200).json(data);

    } catch (error) {
      console.error("ADMIN GET ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);


appoinmentRouter.put(
  "/appointment/:id",
  verifyUser,
  allowRoles("doctor", "admin"),
  async (req, res) => {
    try {
      if (
        req.body.status &&
        !["pending", "approved", "rejected","completed"].includes(req.body.status)
      ) {
        return res.status(400).json({ message: "Invalid status value" });
      }

      const updatedData = await Appointment.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

      if (!updatedData) {
        return res.status(404).json({ message: "Appointment not found" });
      }

      res.status(200).json(updatedData);

    } catch (error) {
      console.error("UPDATE ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);


// ================= DELETE =================
appoinmentRouter.delete(
  "/appointment/:id",
  verifyUser,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const deleted = await Appointment.findByIdAndDelete(req.params.id);

      if (!deleted) {
        return res.status(404).json({ message: "Appointment not found" });
      }

      res.status(200).json({ message: "Deleted successfully" });

    } catch (error) {
      console.error("DELETE ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = appoinmentRouter;