
const Reservation = require("../models/Reservation");
const Battery = require("../models/Battery");

// Get all reservation history
const getReservations = async (req, res) => {
    try {
        const reservations = await Reservation.find().sort({
            reservedAt: -1
        });

        res.status(200).json(reservations);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch reservations",
            error: error.message
        });
    }
};

// Reserve a battery
const reserveBattery = async (req, res) => {
    try {
        const { batteryId } = req.body;

        if (!batteryId) {
            return res.status(400).json({
                message: "Battery ID is required"
            });
        }

        const battery = await Battery.findById(batteryId);

        if (!battery) {
            return res.status(404).json({
                message: "Battery not found"
            });
        }

        if (battery.status !== "Available") {
            return res.status(400).json({
                message: "Battery is not available"
            });
        }

        // Check only active reservations
        const existingReservation = await Reservation.findOne({
            batteryId: battery._id,
            status: "Reserved"
        });

        if (existingReservation) {
            return res.status(400).json({
                message: "Battery already reserved"
            });
        }

        // Create new reservation
        const reservation = await Reservation.create({
            batteryId: battery._id,
            batteryName: battery.batteryName,
            stationName: battery.stationName,
            status: "Reserved"
        });

        // Update battery status
        battery.status = "In Use";
        battery.updatedAt = new Date();

        await battery.save();

        res.status(201).json({
            message: "Battery reserved successfully",
            reservation
        });

    } catch (error) {
        res.status(500).json({
            message: "Reservation failed",
            error: error.message
        });
    }
};

// Release a battery and preserve history
const releaseBattery = async (req, res) => {
    try {
        const reservation = await Reservation.findOne({
            _id: req.params.id,
            status: "Reserved"
        });

        if (!reservation) {
            return res.status(404).json({
                message: "Active reservation not found"
            });
        }

        const battery = await Battery.findById(
            reservation.batteryId
        );

        if (battery) {
            battery.status = "Available";
            battery.updatedAt = new Date();

            await battery.save();
        }

        // Update reservation instead of deleting it
        reservation.status = "Released";
        reservation.releasedAt = new Date();

        await reservation.save();

        res.status(200).json({
            message: "Battery released successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to release battery",
            error: error.message
        });
    }
};

module.exports = {
    getReservations,
    reserveBattery,
    releaseBattery
};
