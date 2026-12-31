
const express = require("express");

const router = express.Router();

const {
    getBatteries,
    addBattery,
    updateBattery,
    deleteBattery
} = require("../controllers/batteryController");

router.get("/", getBatteries);

router.post("/", addBattery);

router.patch("/:id", updateBattery);

router.delete("/:id", deleteBattery);

module.exports = router;
