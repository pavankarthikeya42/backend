const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    treatment: {
        type: String,
        required: true
    },
    subTreatment: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },

    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    patientName: {
        type: String,
        required: true
    },
    patientNumber: {
        type: String,
        required: true,
        match: /^[0-9]{10}$/
    },
    message: {
        type: String,
        default: ""
    },
    prescription: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: ["pending", "completed"],
        default: "pending"
    },
    date: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model('Appointment', appointmentSchema);