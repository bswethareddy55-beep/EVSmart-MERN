
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = require("./config/db");
const Battery = require("./models/Battery");
const Reservation = require("./models/Reservation");

const batteries = [
    // Kukatpally Station
    { batteryName: "BAT-001", stationName: "Kukatpally", stationAddress: "Kukatpally, Hyderabad", status: "Available" },
    { batteryName: "BAT-002", stationName: "Kukatpally", stationAddress: "Kukatpally, Hyderabad", status: "Available" },
    { batteryName: "BAT-003", stationName: "Kukatpally", stationAddress: "Kukatpally, Hyderabad", status: "Charging" },
    { batteryName: "BAT-004", stationName: "Kukatpally", stationAddress: "Kukatpally, Hyderabad", status: "Available" },
    { batteryName: "BAT-005", stationName: "Kukatpally", stationAddress: "Kukatpally, Hyderabad", status: "Charging" },

    // Madhapur Station
    { batteryName: "BAT-006", stationName: "Madhapur", stationAddress: "Madhapur, Hyderabad", status: "Available" },
    { batteryName: "BAT-007", stationName: "Madhapur", stationAddress: "Madhapur, Hyderabad", status: "Available" },
    { batteryName: "BAT-008", stationName: "Madhapur", stationAddress: "Madhapur, Hyderabad", status: "Charging" },
    { batteryName: "BAT-009", stationName: "Madhapur", stationAddress: "Madhapur, Hyderabad", status: "Available" },
    { batteryName: "BAT-010", stationName: "Madhapur", stationAddress: "Madhapur, Hyderabad", status: "Charging" },

    // Ameerpet Station
    { batteryName: "BAT-011", stationName: "Ameerpet", stationAddress: "Ameerpet, Hyderabad", status: "Available" },
    { batteryName: "BAT-012", stationName: "Ameerpet", stationAddress: "Ameerpet, Hyderabad", status: "Available" },
    { batteryName: "BAT-013", stationName: "Ameerpet", stationAddress: "Ameerpet, Hyderabad", status: "Charging" },
    { batteryName: "BAT-014", stationName: "Ameerpet", stationAddress: "Ameerpet, Hyderabad", status: "Available" },
    { batteryName: "BAT-015", stationName: "Ameerpet", stationAddress: "Ameerpet, Hyderabad", status: "Charging" },

    // Kondapur Station
    { batteryName: "BAT-016", stationName: "Kondapur", stationAddress: "Kondapur, Hyderabad", status: "Available" },
    { batteryName: "BAT-017", stationName: "Kondapur", stationAddress: "Kondapur, Hyderabad", status: "Available" },
    { batteryName: "BAT-018", stationName: "Kondapur", stationAddress: "Kondapur, Hyderabad", status: "Charging" },
    { batteryName: "BAT-019", stationName: "Kondapur", stationAddress: "Kondapur, Hyderabad", status: "Available" },
    { batteryName: "BAT-020", stationName: "Kondapur", stationAddress: "Kondapur, Hyderabad", status: "Charging" },

    // Hitech City Station
    { batteryName: "BAT-021", stationName: "Hitech City", stationAddress: "Hitech City, Hyderabad", status: "Available" },
    { batteryName: "BAT-022", stationName: "Hitech City", stationAddress: "Hitech City, Hyderabad", status: "Available" },
    { batteryName: "BAT-023", stationName: "Hitech City", stationAddress: "Hitech City, Hyderabad", status: "Charging" },
    { batteryName: "BAT-024", stationName: "Hitech City", stationAddress: "Hitech City, Hyderabad", status: "Available" },
    { batteryName: "BAT-025", stationName: "Hitech City", stationAddress: "Hitech City, Hyderabad", status: "Charging" },

    // Gachibowli Station
    { batteryName: "BAT-026", stationName: "Gachibowli", stationAddress: "Gachibowli, Hyderabad", status: "Available" },
    { batteryName: "BAT-027", stationName: "Gachibowli", stationAddress: "Gachibowli, Hyderabad", status: "Available" },
    { batteryName: "BAT-028", stationName: "Gachibowli", stationAddress: "Gachibowli, Hyderabad", status: "Charging" },
    { batteryName: "BAT-029", stationName: "Gachibowli", stationAddress: "Gachibowli, Hyderabad", status: "Available" },
    { batteryName: "BAT-030", stationName: "Gachibowli", stationAddress: "Gachibowli, Hyderabad", status: "Charging" }
];

const seedData = async () => {
    try {
        await connectDB();

        // Clear old demo data
        await Reservation.deleteMany({});
        await Battery.deleteMany({});

        // Insert batteries only
        await Battery.insertMany(batteries);

        console.log("30 batteries inserted successfully!");
        console.log("Reservations collection is empty.");
        console.log("Reservations will be created when batteries are reserved.");

    } catch (error) {
        console.error("Seed error:", error.message);
    } finally {
        await mongoose.connection.close();
        process.exit(0);
    }
};

seedData();
