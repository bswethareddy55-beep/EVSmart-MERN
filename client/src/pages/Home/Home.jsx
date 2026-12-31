import React from 'react'
import styles from './home.module.css'
import { NavLink } from 'react-router-dom'
import { IoMdLogIn } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";
import { IoMdBatteryCharging } from "react-icons/io";
import { FaCalendarAlt } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import saveTime from '../../assets/saveTime.png'
import mobility from '../../assets/mobility.png'
import smart from '../../assets/smart.png'
import { FaUserPlus } from "react-icons/fa";
import Footer from '../../component/Footer';

const Home = () => {
  return (
    <>
      <div className={styles.homeContainer}>
        <div className={styles.bgContainer}>
          <h3>Smart Swaps, Better Tomorrow</h3>
          <h1>Smart Battery Swapping for a Smarter <span>EV Future.</span></h1>
          <p>EVSmart makes electric mobility more convenient with smart battery-swapping station. Replace your depleted battery and continue your journey instantly</p>
          <div id={styles.btn}>
            <NavLink to="/register"><button id={styles.register}>Get Stated <FaArrowRight className={styles.icon} /></button></NavLink>
            <NavLink to="/login"><button id={styles.login}><IoMdLogIn className={styles.icon} />Login</button></NavLink>
          </div>
        </div>
        <div className={styles.features}>
          <h3>Features</h3>
          <h2>Everything You Need in One Platform</h2>
          <hr />
          <div className={styles.featureCards}>
            <div className={styles.featureCard}>
              <div className={styles.cardHead}>
                <IoMdBatteryCharging className={styles.cardIcons} />
                <h3>Live Battery Availability</h3>
              </div>
              <p>Check real-time battery availability at nearby swapping stations.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.cardHead}>
                <FaCalendarAlt className={styles.cardIcons} />
                <h3>Smart Reservation</h3>
              </div>
              <p>Reservw your compatible battery in advance and save your time</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.cardHead}>
                <FaUsers className={styles.cardIcons} />
                <h3>Digital Queue management</h3>
              </div>
              <p>Join virtual queue and get notified when your turn is ready</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.cardHead}>
                <FaLocationDot className={styles.cardIcons} />
                <h3>Nearby Stations</h3>
              </div>
              <p>Find the closest battery swapping stations with route navigation</p>
            </div>
          </div>
        </div>
        <div className={styles.choose}>
          <h1>Why Choose EVSmart?</h1>
          <div className={styles.chooseCard}>
            <img src={saveTime} alt="" />
            <div className={styles.cardDesc}>
              <h3>Save Time</h3>
              <p>Reduce waiting time with battery reservations and digital queues.</p>
            </div>
          </div>
          <div className={styles.chooseCard}>
            <img src={mobility} alt="" />
            <div className={styles.cardDesc}>
              <h3>Convenient Mobility</h3>
              <p>Make your daily electric scooter journeys easier.</p>
            </div>
          </div>
          <div className={styles.chooseCard}>
            <img src={smart} alt="" />
            <div className={styles.cardDesc}>
              <h3>Smart Baterry Management</h3>
              <p>Find and reserve compatible batteries through one platform</p>
            </div>
          </div>
        </div>
        <div className={styles.start}>
          <h1>Ready to Power Your EV Journey</h1>
          <p>Create your EVSmart account and experience smarter battery swapping.</p>
          <NavLink to="/register"><button id={styles.register}><FaUserPlus className={styles.icon} />Register</button></NavLink>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Home
