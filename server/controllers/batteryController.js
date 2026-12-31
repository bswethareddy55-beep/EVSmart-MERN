
const Battery = require("../models/Battery");

// Get all batteries
const getBatteries = async (req, res) => {
    try {
        const batteries = await Battery.find();

        res.status(200).json(batteries);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch batteries",
            error: error.message
        });
    }
};

// Add a new battery
const addBattery = async (req, res) => {
    try {
        const { batteryName, stationName, stationAddress, status } = req.body;

        const battery = new Battery({
            batteryName,
            stationName,
            stationAddress,
            status
        });

        await battery.save();

        res.status(201).json({
            message: "Battery added successfully",
            battery
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add battery",
            error: error.message
        });
    }
};

// Update battery
const updateBattery = async (req, res) => {
    try {
        const battery = await Battery.findByIdAndUpdate(
            req.params.id,
            {
                ...req.body,
                updatedAt: new Date()
            },
            { new: true, runValidators: true }
        );

        if (!battery) {
            return res.status(404).json({
                message: "Battery not found"
            });
        }

        res.status(200).json({
            message: "Battery updated successfully",
            battery
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update battery",
            error: error.message
        });
    }
};

// Delete battery
const deleteBattery = async (req, res) => {
    try {
        const battery = await Battery.findByIdAndDelete(req.params.id);

        if (!battery) {
            return res.status(404).json({
                message: "Battery not found"
            });
        }

        res.status(200).json({
            message: "Battery deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete battery",
            error: error.message
        });
    }
};

module.exports = {
    getBatteries,
    addBattery,
    updateBattery,
    deleteBattery
};
