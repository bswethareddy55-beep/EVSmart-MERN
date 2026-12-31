
import React from 'react'
import styles from './stations.module.css'
import { IoLocateSharp, IoLocationSharp } from 'react-icons/io5'
import { FaDirections } from 'react-icons/fa'

const StationCard = ({ item, onViewDetails }) => {

    const handleNavigate = () => {
        const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}`
        window.open(url, '_self')
    }

    return (
        <div className={styles.StationCard}>
            <div className={styles.stationIcon}>
                <IoLocateSharp />
            </div>

            <div className={styles.stationInfo}>
                <h3>{item.name}</h3>

                <p className={styles.address}>
                    <IoLocationSharp />
                    {item.address}
                </p>

                <div className={styles.batteryStats}>
                    <p>Total Batteries : {item.total}</p>
                    <p>Available : {item.available}</p>
                    <p>Charging : {item.charging}</p>
                    <p>In Use : {item.inUse}</p>
                </div>

                <div className={styles.stationButtons}>
                    <button
                        className={styles.detailsButton}
                        onClick={onViewDetails}
                    >
                        View Details
                    </button>

                    <button
                        className={styles.navigateButton}
                        onClick={handleNavigate}
                    >
                        <FaDirections />
                        Navigate
                    </button>
                </div>
            </div>
        </div>
    )
}

export default StationCard
