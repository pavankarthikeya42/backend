const mongoose = require("mongoose");

const treatmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  description: String
});

module.exports = mongoose.model("Treatment", treatmentSchema);