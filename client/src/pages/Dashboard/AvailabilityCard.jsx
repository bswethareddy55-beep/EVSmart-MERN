
import React from 'react'
import styles from './dashboard.module.css'

const AvailabilityCard = ({
    percentage,
    available,
    total
}) => {

    return (
        <div className={styles.availabilityCard}>

            <h3>Battery Availability</h3>

            <div className={styles.availabilityContent}>

                <div
                    className={styles.circle}
                    style={{
                        background: `conic-gradient(#39ff14 ${percentage * 3.6}deg, #303030 0deg)`
                    }}
                >

                    <div className={styles.circleInner}>
                        <h2>
                            {percentage}<small>%</small>
                        </h2>

                        <p>Available</p>
                    </div>

                </div>

                <div className={styles.availabilityInfo}>
                    <h4>Available Batteries</h4>

                    <h2>{available} of {total}</h2>

                    <p>Ready for battery swapping</p>
                </div>

            </div>

        </div>
    )
}

export default AvailabilityCard
