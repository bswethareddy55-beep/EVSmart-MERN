import React from 'react'
import styles from './features.module.css'
import { IoMdBatteryCharging } from "react-icons/io";
import { FaCalendarAlt, FaUsers, FaBell } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";

const FeatureCards = () => {
    const features = [
        {
        icon: <IoMdBatteryCharging />,
        title: "1. Live Battery Availability",
        desc: "Check real-time battery availability at nearby swapping stations. Know before you go"
        },
        {
        icon: <IoLocationOutline />,
        title: "2. Nearby Battery Stations",
        desc: "Find nearby battery swapping stations and view their current battery stock instantly."
        },
        {
        icon: <FaCalendarAlt />,
        title: "3. Smart Battery Reservation",
        desc: "Reserve a compatible battery in advance and avoid long waits at stations."
        },
        {
        icon: <IoMdBatteryCharging />,
        title: "4. Battery Status Tracking",
        desc: "View battery charge levels and status - Available,Charging, In Use and Maintenance"
        },
        {
        icon: <FaUsers />,
        title: "5. Digital Queue Management",
        desc: "Join the  virtual queue and check your position before your battery swap."
        },
        {
        icon: <FaBell />,
        title: "6. Instant Notifications",
        desc: "Get real-time updates  about reservations, availability and queue status."
        }
    ]
  return (
    <div className={styles.onePlatform}>
        <h1>Everything You Need in One Platform </h1>
        <hr />
        <div className={styles.featureCards}>
            {features.map((item,index)=>(
                <div className={styles.card} key={index}>
                    <div className={styles.icons}>{item.icon}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                </div>
            ))}
        </div>
      </div>
  )
}

export default FeatureCards
