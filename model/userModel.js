const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            
        },

        phone: {
            type: String,
            required: true,
           
        },
        type: {
            type: String,
            enum: ["doctor", "patient", "admin"],
            default: "patient",
        },
        password: {
            type: String,
            required: true,
            minlength: 6
        }
    }
);

module.exports = mongoose.model("User", userSchema);