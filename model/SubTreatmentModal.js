const mongoose = require("mongoose");

const subTreatmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  treatment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Treatment"
  }
});

module.exports = mongoose.model("SubTreatment", subTreatmentSchema);