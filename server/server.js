
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database connection
const connectDB = require("./config/db");

// Import routes
const userRoutes = require("./routes/userRoutes");
const batteryRoutes = require("./routes/batteryRoutes");
const reservationRoutes = require("./routes/reservationRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to EVSmart Backend");
});

// API routes
app.use("/api/users", userRoutes);
app.use("/api/batteries", batteryRoutes);
app.use("/api/reservations", reservationRoutes);

// Server configuration
const PORT = process.env.PORT || 5000;

// Connect MongoDB and start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`EVSmart server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
