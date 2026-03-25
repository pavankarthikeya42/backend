const express = require("express");
const userRouter = express.Router();
const userModel = require("../model/userModel");

const jwt = require("jsonwebtoken");
const verifyUser = require("../middleware/auth");
const allowRoles = require("../middleware/role");

const SECRET_KEY = "your_secret_key";


userRouter.post("/register", async (req, res) => {
  try {
    console.log("REQ BODY:", req.body); 

    let { name, email, phone, password, type } = req.body;

    name = name?.toString().trim();
    email = email?.toString().trim();
    phone = phone?.toString().trim();
    password = password?.toString().trim();

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        message: "All fields required",
        received: { name, email, phone, password } 
      });
    }

    if (type === "admin") {
      return res.status(403).json({ message: "Cannot create admin" });
    }

    const existingUser = await userModel.findOne({
      $or: [{ email }, { phone }]
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists with this email or phone"
      });
    }

    const newUser = new userModel({
      name,
      email,
      phone,
      password,
      type: type || "patient"
    });

    await newUser.save();

    const userResponse = newUser.toObject();
    delete userResponse.password;

    res.status(201).json({
      message: "Registered successfully",
      user: userResponse
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});


userRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, type: user.type },
      SECRET_KEY,
      { expiresIn: "1d" }
    );

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      message: "Login successful",
      user: userResponse,
      token
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

userRouter.put("/:id", verifyUser, async (req, res) => {
  const updated = await userModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  ).select("-password");

  res.json(updated);
});

userRouter.get("/profile", verifyUser, (req, res) => {
  res.json({ message: "Profile data", user: req.user });
});


userRouter.get(
  "/all",
  verifyUser,
  allowRoles("admin"),
  async (req, res) => {
    const users = await userModel
      .find({ type: { $ne: "admin" } }) 
      .select("-password");

    res.json(users);
  }
);


userRouter.get(
  "/dashboard",
  verifyUser,
  allowRoles("doctor", "admin"),
  (req, res) => {
    res.json({ message: "Doctor/Admin dashboard" });
  }
);

userRouter.delete(
  "/:id",
  verifyUser,
  allowRoles("admin"),
  async (req, res) => {
    await userModel.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  }
);

userRouter.get("/doctors", async (req, res) => {
  try {
    const doctors = await userModel
      .find({ type: "doctor" })
      .select("name");

    res.json(doctors);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = userRouter;