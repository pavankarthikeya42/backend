const express = require("express");
const router = express.Router();

const Treatment = require("../model/Treatment");
const verifyUser = require("../middleware/auth");
const allowRoles = require("../middleware/role");


router.get("/treatment", async (req, res) => {
  try {
    const data = await Treatment.find();
    res.status(200).json(data);
  } catch (error) {
    console.error("GET ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});


router.post(
  "/treatment",
  verifyUser,
  allowRoles("doctor", "admin"),
  async (req, res) => {
    try {
      const { name, description } = req.body;

      if (!name) {
        return res.status(400).json({ message: "Treatment name is required" });
      }

      const existing = await Treatment.findOne({ name });
      if (existing) {
        return res.status(400).json({ message: "Treatment already exists" });
      }

      const newData = new Treatment({ name, description });
      const result = await newData.save();

      res.status(201).json({
        message: "Treatment added successfully",
        data: result
      });

    } catch (error) {
      console.error("POST ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);


router.put(
  "/treatment/:id",
  verifyUser,
  allowRoles("doctor", "admin"),
  async (req, res) => {
    try {
      const updated = await Treatment.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({ message: "Treatment not found" });
      }

      res.status(200).json({
        message: "Treatment updated successfully",
        data: updated
      });

    } catch (error) {
      console.error("UPDATE ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);


router.delete(
  "/treatment/:id",
  verifyUser,
  allowRoles("admin", "doctor"), 
  async (req, res) => {
    try {
      const deleted = await Treatment.findByIdAndDelete(req.params.id);

      if (!deleted) {
        return res.status(404).json({ message: "Treatment not found" });
      }

      res.status(200).json({
        message: "Treatment deleted successfully"
      });

    } catch (error) {
      console.error("DELETE ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  }
);


router.get("/treatment/:id", async (req, res) => {
  try {
    const data = await Treatment.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Treatment not found" });
    }

    res.status(200).json(data);

  } catch (error) {
    console.error("GET SINGLE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;