
const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
    batteryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Battery",
        required: true
    },

    batteryName: {
        type: String,
        required: true
    },

    stationName: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Reserved", "Released"],
        default: "Reserved"
    },

    reservedAt: {
        type: Date,
        default: Date.now
    },

    releasedAt: {
        type: Date,
        default: null
    }
});

const Reservation = mongoose.model("Reservation", reservationSchema);

module.exports = Reservation;
