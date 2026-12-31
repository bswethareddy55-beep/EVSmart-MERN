
const express = require("express");

const router = express.Router();

const {
    getReservations,
    reserveBattery,
    releaseBattery
} = require("../controllers/reservationController");

router.get("/", getReservations);

router.post("/", reserveBattery);

router.delete("/:id", releaseBattery);

module.exports = router;
