
import React from 'react'

import {
    FaBatteryFull,
    FaCheckCircle,
    FaBolt,
    FaBatteryHalf
} from 'react-icons/fa'

import styles from './dashboard.module.css'

const DashboardStats = ({
    total,
    available,
    charging,
    inUse
}) => {
    return (
        <div className={styles.statsContainer}>
            <div className={styles.statCard}>
                <div className={styles.statIcon}>
                    <FaBatteryFull />
                </div>
                <div>
                    <p>Total Batteries</p>
                    <h2>{total}</h2>
                    <small>Across stations</small>
                </div>
            </div>
            <div className={styles.statCard}>
                <div className={styles.statIcon}>
                    <FaCheckCircle />
                </div>
                <div>
                    <p>Available</p>
                    <h2 className={styles.green}>{available}</h2>
                    <small>Ready to use</small>
                </div>
            </div>
            <div className={styles.statCard}>
                <div className={`${styles.statIcon} ${styles.yellowIcon}`}>
                    <FaBolt />
                </div>
                <div>
                    <p>Charging</p>
                    <h2 className={styles.yellow}>{charging}</h2>
                    <small>Currently charging</small>
                </div>
            </div>
            <div className={styles.statCard}>
                <div className={`${styles.statIcon} ${styles.redIcon}`}>
                    <FaBatteryHalf />
                </div>
                <div>
                    <p>In Use</p>
                    <h2 className={styles.red}>{inUse}</h2>
                    <small>Currently in use</small>
                </div>
            </div>
        </div>
    )
}

export default DashboardStats
