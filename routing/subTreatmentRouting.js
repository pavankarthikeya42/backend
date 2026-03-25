const express = require("express");
const router = express.Router();

const SubTreatment = require("../model/SubTreatmentModal");
const verifyUser = require("../middleware/auth");
const allowRoles = require("../middleware/role");


router.get("/sub-treatment", async (req, res) => {
  try {
    const data = await SubTreatment.find()
      .populate("treatment", "name");

    res.status(200).json(data);

  } catch (error) {
    console.error("GET ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});


router.post(
  "/sub-treatment",
  verifyUser,
  allowRoles("doctor", "admin"),
  async (req, res) => {
    try {
      const newData = new SubTreatment(req.body);
      const result = await newData.save();

      res.status(201).json(result);

    } catch (error) {
      console.error("POST ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);


router.put(
  "/sub-treatment/:id",
  verifyUser,
  allowRoles("doctor", "admin"),
  async (req, res) => {
    try {
      const updated = await SubTreatment.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

      if (!updated) {
        return res.status(404).json({ message: "SubTreatment not found" });
      }

      res.status(200).json(updated);

    } catch (error) {
      console.error("UPDATE ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);


router.delete(
  "/sub-treatment/:id",
  verifyUser,
  allowRoles("admin", "doctor"),
  async (req, res) => {
    try {
      const deleted = await SubTreatment.findByIdAndDelete(req.params.id);

      if (!deleted) {
        return res.status(404).json({ message: "SubTreatment not found" });
      }

      res.status(200).json({ message: "Deleted successfully" });

    } catch (error) {
      console.error("DELETE ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;