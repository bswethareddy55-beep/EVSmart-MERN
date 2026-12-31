
import React, { useEffect, useState } from 'react';
import API from '../../api/axiosInstance';
import styles from './dashboard.module.css';

import DashboardHeader from './DashboardHeader';
import DashboardStats from './DashboardStats';
import AvailabilityCard from './AvailabilityCard';
import QuickActions from './QuickActions';
import BatteryTable from './BatteryTable';

const Dashboard = () => {

    const [batteries, setBatteries] = useState([]);
    const [station, setStation] = useState("All Stations");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Get batteries from MongoDB
    const getBatteries = async () => {
        try {
            const response = await API.get("/batteries");

            console.log("Batteries:", response.data);

            setBatteries(
                Array.isArray(response.data) ? response.data : []
            );

            setError("");

        } catch (err) {

            console.error("Fetching batteries failed:", err);

            setError(
                err.response?.data?.message ||
                "Unable to fetch battery data."
            );

        } finally {
            setLoading(false);
        }
    };

    // Load batteries and refresh every 5 seconds
    useEffect(() => {
        getBatteries();
    }, []);

    // Get station names
    const stationNames = [
        "All Stations",
        ...new Set(
            batteries
                .map(item => item.stationName)
                .filter(Boolean)
        )
    ];

    // Filter batteries by station
    const filteredBatteries =
        station === "All Stations"
            ? batteries
            : batteries.filter(
                item => item.stationName === station
            );

    // Calculate battery statistics
    const total = filteredBatteries.length;

    const available = filteredBatteries.filter(
        item => item.status?.toLowerCase() === "available"
    ).length;

    const charging = filteredBatteries.filter(
        item => item.status?.toLowerCase() === "charging"
    ).length;

    const inUse = filteredBatteries.filter(
        item => item.status?.toLowerCase() === "in use"
    ).length;

    // Calculate availability percentage
    const percentage = total > 0
        ? Math.round((available / total) * 100)
        : 0;

    // Reserve and release battery
    
    const reserveBattery = async (id, currentStatus) => {
        try {
            if (currentStatus.toLowerCase() === "available") {

                const response = await API.post("/reservations", {
                    batteryId: id
                });

                console.log(response.data.message);

            } else if (currentStatus.toLowerCase() === "in use") {

                const response = await API.get("/reservations");

                // Find only the active reservation
                const reservation = response.data.find(
                    item =>
                        String(item.batteryId) === String(id) &&
                        item.status === "Reserved"
                );

                if (reservation) {
                    const releaseResponse = await API.delete(
                        `/reservations/${reservation._id}`
                    );

                    console.log(releaseResponse.data.message);
                }
            }

            // Refresh battery data
            await getBatteries();

        } catch (error) {
            console.error(
                "Battery operation failed:",
                error.response?.data?.message || error.message
            );
        }
    };


    return (

        <div className={styles.dashboard}>

            <DashboardHeader
                station={station}
                setStation={setStation}
                stationNames={stationNames}
            />

            {loading ? (

                <p>Loading battery data...</p>

            ) : error ? (

                <p>{error}</p>

            ) : (

                <>

                    <DashboardStats
                        total={total}
                        available={available}
                        charging={charging}
                        inUse={inUse}
                    />

                    <div className={styles.mainContent}>

                        <div className={styles.leftContent}>

                            <AvailabilityCard
                                percentage={percentage}
                                available={available}
                                total={total}
                            />

                            <QuickActions />

                        </div>

                        <BatteryTable
                            batteries={filteredBatteries}
                            reserveBattery={reserveBattery}
                        />

                    </div>

                </>

            )}

        </div>

    );
};

export default Dashboard;
