
import React from 'react'
import { FaMapMarkerAlt, FaHistory } from 'react-icons/fa'
import styles from './dashboard.module.css'

const DashboardHeader = ({
    station,
    setStation,
    stationNames
}) => {
    return (
        <>
            <div className={styles.topSection}>
                <div>
                    <p className={styles.welcome}>
                        Welcome back, User! 👋
                    </p>
                    <h1>
                        <span>EVSmart</span> Dashboard
                    </h1>
                    <p className={styles.subtitle}>
                        Monitor battery availability and station status.
                    </p>
                </div>
                <div className={styles.stationFilter}>
                    <FaMapMarkerAlt />
                    <select
                        value={station}
                        onChange={(e) => setStation(e.target.value)}>
                        {stationNames.map((name, index) => (
                            <option key={index} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            <p className={styles.updateText}>
                <FaHistory /> Data refreshes every 5 seconds
            </p>
        </>
    )
}

export default DashboardHeader
