const mongoose = require("mongoose");

const userappointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    date: {
      type: Date,
      default: Date.now
    },

    treatment: {
      type: String,
      required: true
    },

    notes: {
      type: String
    },

    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "completed"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserAppointment", userappointmentSchema);