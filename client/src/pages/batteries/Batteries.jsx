
import React, { useEffect, useState } from "react";
import API from "../../api/axiosInstance";
import styles from "./batteries.module.css";

const Batteries = () => {
    const [batteries, setBatteries] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    // Fetch batteries
    const getBatteries = async () => {
        try {
            const response = await API.get("/batteries");
            setBatteries(response.data);
        } catch (error) {
            console.error("Unable to fetch batteries:", error);
        }
    };

    useEffect(() => {
        getBatteries();
    }, []);

    // Search and filter batteries
    const filteredBatteries = batteries.filter((battery) => {
        const matchesSearch =
            battery.batteryName.toLowerCase().includes(search.toLowerCase()) ||
            battery.stationName.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || battery.status === filter;

        return matchesSearch && matchesFilter;
    });

    return (
        <div className={styles.batteriesPage}>

            <div className={styles.header}>
                <div>
                    <h1>Battery Management</h1>
                    <p>View and monitor all EVSmart batteries.</p>
                </div>
            </div>

            {/* Search and Filter */}
            <div className={styles.controls}>
                <input
                    type="text"
                    placeholder="Search battery or station..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="All">All Status</option>
                    <option value="Available">Available</option>
                    <option value="Charging">Charging</option>
                    <option value="In Use">In Use</option>
                </select>
            </div>

            {/* Summary Cards */}
            <div className={styles.summary}>
                <div>
                    <h3>{batteries.length}</h3>
                    <p>Total Batteries</p>
                </div>

                <div>
                    <h3>
                        {batteries.filter(
                            b => b.status === "Available"
                        ).length}
                    </h3>
                    <p>Available</p>
                </div>

                <div>
                    <h3>
                        {batteries.filter(
                            b => b.status === "Charging"
                        ).length}
                    </h3>
                    <p>Charging</p>
                </div>

                <div>
                    <h3>
                        {batteries.filter(
                            b => b.status === "In Use"
                        ).length}
                    </h3>
                    <p>In Use</p>
                </div>
            </div>

            {/* Battery Table */}
            <div className={styles.tableContainer}>
                <table>
                    <thead>
                        <tr>
                            <th>Battery ID</th>
                            <th>Station</th>
                            <th>Address</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredBatteries.length > 0 ? (
                            filteredBatteries.map((battery) => (
                                <tr key={battery._id}>
                                    <td>{battery.batteryName}</td>
                                    <td>{battery.stationName}</td>
                                    <td>{battery.stationAddress}</td>

                                    <td>
                                        <span
                                            className={`${styles.status} ${
                                                battery.status === "Available"
                                                    ? styles.available
                                                    : battery.status === "Charging"
                                                    ? styles.charging
                                                    : styles.inUse
                                            }`}
                                        >
                                            {battery.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4">
                                    No batteries found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default Batteries;
