import React from 'react'
import styles from './stations.module.css'

const StationDetails = ({station,onClose}) => {
  return (
    <div className={styles.modalOverlay}>
        <div className={styles.modal}>
            <button className={styles.closeButton} onClick={onClose}>
                x
            </button>
            <h2>{station.name}</h2>
            <p>Total baterries : {station.total}</p>
            <p>Available : {station.available}</p>
            <p>Charging : {station.charging}</p>
            <p>In Use : {station.inUse}</p>
            <h3>Battery List</h3>
            <div className={styles.batteryList}>
                {
                    station.batteries.map(item => (
                        <div key={item.id}>
                            <p>{item.batteryName || `Battery ${item.id}`}</p>
                            <p>Status : {item.status}</p>
                        </div>
                    ))
                }
            </div>
            <button onClick={onClose} className={styles.detailsButton}>Close</button>
        </div>
      
    </div>
  )
}

export default StationDetails
