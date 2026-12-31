
const mongoose = require("mongoose");

const batterySchema = new mongoose.Schema({

    batteryName: {
        type: String,
        required: true
    },

    stationName: {
        type: String,
        required: true
    },

    stationAddress: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Available", "Charging", "In Use"],
        default: "Available"
    },

    updatedAt: {
        type: Date,
        default: Date.now
    }

});

const Battery = mongoose.model("Battery", batterySchema);

module.exports = Battery;
