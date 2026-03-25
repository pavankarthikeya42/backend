const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/   
    },
    phone: {
        type: String,   
        required: true,
        match: /^[0-9]{10}$/ 
    }
}, {
    timestamps: true   
});

module.exports = mongoose.model('Contact', contactSchema);