
import React, { useEffect, useState } from "react";
import API from "../../api/axiosInstance";
import styles from "./history.module.css";

const ReservationHistory = () => {
    const [historyData, setHistoryData] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    // Fetch reservation history
    const getHistory = async () => {
        try {
            const response = await API.get("/reservations");
            setHistoryData(response.data);
        } catch (error) {
            console.error("Unable to fetch history:", error);
        }
    };

    useEffect(() => {
        getHistory();
    }, []);

    // Search and filter
    const filteredHistory = historyData.filter((item) => {
        const matchesSearch =
            item.batteryName?.toLowerCase().includes(search.toLowerCase()) ||
            item.stationName?.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || item.status === filter;

        return matchesSearch && matchesFilter;
    });

    // Format date
    const formatDate = (date) => {
        if (!date) return "-";
        return new Date(date).toLocaleString();
    };

    return (
        <div className={styles.historyPage}>

            <div className={styles.header}>
                <h1>Reservation History</h1>
                <p>Track battery reservations and releases.</p>
            </div>

            {/* Summary */}
            <div className={styles.summary}>
                <div>
                    <h3>{historyData.length}</h3>
                    <p>Total Records</p>
                </div>

                <div>
                    <h3>
                        {historyData.filter(
                            item => item.status === "Reserved"
                        ).length}
                    </h3>
                    <p>Active Reservations</p>
                </div>

                <div>
                    <h3>
                        {historyData.filter(
                            item => item.status === "Released"
                        ).length}
                    </h3>
                    <p>Released Batteries</p>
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
                    <option value="Reserved">Reserved</option>
                    <option value="Released">Released</option>
                </select>
            </div>

            {/* History Table */}
            <div className={styles.tableContainer}>
                <table>
                    <thead>
                        <tr>
                            <th>Battery ID</th>
                            <th>Station</th>
                            <th>Reserved At</th>
                            <th>Released At</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredHistory.length > 0 ? (
                            filteredHistory.map((item) => (
                                <tr key={item._id}>
                                    <td>{item.batteryName}</td>
                                    <td>{item.stationName}</td>
                                    <td>{formatDate(item.reservedAt)}</td>
                                    <td>{formatDate(item.releasedAt)}</td>
                                    <td>
                                        <span
                                            className={`${styles.status} ${
                                                item.status === "Reserved"
                                                    ? styles.reserved
                                                    : styles.released
                                            }`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">
                                    No reservation history found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default ReservationHistory;
