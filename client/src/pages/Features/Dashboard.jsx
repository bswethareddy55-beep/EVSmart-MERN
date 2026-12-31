
import React, { useEffect, useState } from 'react';
import API from '../../api/axiosInstance';
import styles from './features.module.css';

import { IoMdBatteryCharging } from "react-icons/io";
import { FaLayerGroup } from "react-icons/fa";
import { MdElectricBolt } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";

const Dashboard = () => {

    const [batteries, setBatteries] = useState([]);
    const [stationName, setStationName] = useState("All Stations");

    // Fetch batteries from MongoDB
    async function getBatteries() {
        try {
            const response = await API.get("/batteries");

            console.log("Features battery data:", response.data);

            setBatteries(
                Array.isArray(response.data) ? response.data : []
            );

        } catch (error) {
            console.log("Error fetching batteries:", error);
        }
    }

    useEffect(() => {

        getBatteries();

        const interval = setInterval(() => {
            getBatteries();
        }, 5000);

        return () => clearInterval(interval);

    }, []);

    // Get station names dynamically
    const stationNames = [
        "All Stations",
        ...new Set(
            batteries.map(item => item.stationName).filter(Boolean)
        )
    ];

    // Filter batteries by station
    const stationBatteries =
        stationName === "All Stations"
            ? batteries
            : batteries.filter(
                item => item.stationName === stationName
            );

    // Battery statistics
    const available = stationBatteries.filter(
        item => item.status?.toLowerCase() === "available"
    ).length;

    const charging = stationBatteries.filter(
        item => item.status?.toLowerCase() === "charging"
    ).length;

    const inUse = stationBatteries.filter(
        item => item.status?.toLowerCase() === "in use"
    ).length;

    const total = stationBatteries.length;

    const percentage = total > 0
        ? (available / total) * 100
        : 0;

    // Stock cards
    const stock = [
        {
            icon: <IoMdBatteryCharging />,
            count: available,
            title: "Available",
            className: styles.available
        },
        {
            icon: <MdElectricBolt />,
            count: charging,
            title: "Charging",
            className: styles.charging
        },
        {
            icon: <IoMdBatteryCharging />,
            count: inUse,
            title: "In Use",
            className: styles.inuse
        },
        {
            icon: <FaLayerGroup />,
            count: total,
            title: "Total Stock",
            className: styles.total
        }
    ];

    return (

        <div className={styles.dashboard}>

            <div className={styles.dashboardContent}>

                <h4>SMART DASHBOARD</h4>

                <h1>
                    Battery Stock<br />
                    at a Glance
                </h1>

                <p>
                    Get a quick overview of battery availability at any station.
                    Plan your visit better and enjoy a seamless swapping experience.
                </p>

                <button>
                    Explore Stations <FaArrowRight />
                </button>

            </div>

            <div className={styles.stockDashboard}>

                <div className={styles.stationHeader}>

                    <select
                        value={stationName}
                        onChange={(e) => setStationName(e.target.value)}
                    >

                        {stationNames.map((name, index) => (
                            <option key={index} value={name}>
                                {name}
                            </option>
                        ))}

                    </select>

                    <span>● Live</span>

                </div>

                <div className={styles.stockCards}>

                    {stock.map((item, index) => (

                        <div
                            className={`${styles.stockCard} ${item.className}`}
                            key={index}
                        >

                            <div className={styles.stockIcon}>
                                {item.icon}
                            </div>

                            <h1>{item.count}</h1>

                            <p>{item.title}</p>

                        </div>

                    ))}

                </div>

                <div className={styles.progressSection}>

                    <div className={styles.progressHead}>

                        <h3>Stock Availability</h3>

                        <span>{percentage.toFixed(1)}%</span>

                    </div>

                    <div className={styles.progressBar}>

                        <div
                            className={styles.progress}
                            style={{
                                width: `${percentage}%`
                            }}
                        ></div>

                    </div>

                    <p>
                        Updated automatically every 5 seconds
                    </p>

                </div>

            </div>

        </div>

    );
};

export default Dashboard;
