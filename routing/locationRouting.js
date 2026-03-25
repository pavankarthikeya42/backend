const express = require("express");
const router = express.Router();

const Location = require("../model/LocationModel");
const verifyUser = require("../middleware/auth");
const allowRoles = require("../middleware/role");


router.get("/location", async (req, res) => {
  try {
    const data = await Location.find();
    res.status(200).json(data);

  } catch (error) {
    console.error("GET ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});


router.post(
  "/location",
  verifyUser,
  allowRoles("admin", "doctor"),
  async (req, res) => {
    try {
      const newLoc = new Location(req.body);
      const result = await newLoc.save();

      res.status(201).json(result);

    } catch (error) {
      console.error("POST ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);


router.put(
  "/location/:id",
  verifyUser,
  allowRoles("admin", "doctor"),
  async (req, res) => {
    try {
      const updated = await Location.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

      if (!updated) {
        return res.status(404).json({ message: "Location not found" });
      }

      res.status(200).json(updated);

    } catch (error) {
      console.error("UPDATE ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);


router.delete(
  "/location/:id",
  verifyUser,
  allowRoles("admin", "doctor"), 
  async (req, res) => {
    try {
      const deleted = await Location.findByIdAndDelete(req.params.id);

      if (!deleted) {
        return res.status(404).json({ message: "Location not found" });
      }

      res.status(200).json({ message: "Deleted successfully" });

    } catch (error) {
      console.error("DELETE ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;