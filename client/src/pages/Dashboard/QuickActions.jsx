
import React from 'react'
import { Link } from 'react-router-dom'

import {
    FaMapMarkerAlt,
    FaBatteryFull,
    FaHistory
} from 'react-icons/fa'

import styles from './dashboard.module.css'

const QuickActions = () => {

    return (
        <div className={styles.quickActions}>
            <h3>Quick Actions</h3>
            <div className={styles.actionCards}>
                <Link to="/stations" className={styles.actionCard}>
                    <FaMapMarkerAlt />
                    <div>
                        <h4>Find Stations</h4>
                        <p>View all stations</p>
                    </div>
                </Link>
                <Link to="/batteries" className={styles.actionCard}>
                    <FaBatteryFull />
                    <div>
                        <h4>All Batteries</h4>
                        <p>View all batteries</p>
                    </div>
                </Link>
                <Link to="/history" className={styles.actionCard}>
                    <FaHistory />
                    <div>
                        <h4>History</h4>
                        <p>View your activity</p>
                    </div>
                </Link>
            </div>
        </div>
    )
}

export default QuickActions
