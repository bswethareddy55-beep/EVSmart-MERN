
import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'

import styles from './dashboard.module.css'

const BatteryTable = ({
    batteries,
    reserveBattery
}) => {

    return (

        <div className={styles.detailsCard}>

            <h3>Battery Details</h3>
            <div className={styles.tableContainer}>
                <table>
                    <thead>
                        <tr>
                            <th>Battery ID</th>
                            <th>Station</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {batteries.map((item) => {
                            const status = item.status?.toLowerCase()
                            return (
                                <tr key={item._id}>
                                    <td>
                                        {item.batteryName}
                                    </td>
                                    <td>
                                        {item.stationName}
                                    </td>
                                    <td>
                                        <span className={
                                            status === "available"
                                                ? styles.available
                                                : status === "charging"
                                                ? styles.charging
                                                : styles.inUse
                                        }>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className={styles.reserveBtn}
                                            disabled={status === "charging"}
                                            onClick={() =>
                                                reserveBattery(item._id, status)
                                            }>
                                            {status === "available"
                                                ? "Reserve"
                                                : status === "in use"
                                                ? "Release"
                                                : "Charging"}
                                        </button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                {batteries.length === 0 && (
                    <p className={styles.empty}>
                        No batteries available in this station.
                    </p>
                )}
            </div>
            <Link to="/batteries" className={styles.viewAll}>
                View all batteries <FaArrowRight />
            </Link>
        </div>

    )
}

export default BatteryTable
