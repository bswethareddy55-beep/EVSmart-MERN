
import React, { useState, useEffect } from 'react'
import styles from './navbar.module.css'
import logo from '../assets/logo.png'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'

import { IoMdLogIn } from "react-icons/io"
import {
    FaUserPlus,
    FaThLarge,
    FaChargingStation,
    FaBatteryFull,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaSignOutAlt
} from "react-icons/fa"

const Navbar = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const [isLoggedIn, setIsLoggedIn] = useState(
        Boolean(sessionStorage.getItem("loginDetails"))
    )

    const [showProfile, setShowProfile] = useState(false)

    const user = JSON.parse(
        sessionStorage.getItem("loginDetails") || "{}"
    )

    // Update navbar when route changes 
    useEffect(() => {
        setIsLoggedIn(Boolean(sessionStorage.getItem("loginDetails")))
        setShowProfile(false)
    }, [location.pathname])

    function handleLogout() {
        sessionStorage.removeItem("loginDetails")
        setIsLoggedIn(false)
        setShowProfile(false)
        navigate('/login')
    }

    return (
        <nav id={styles.header}>

            <div id={styles.logo}>
                <img src={logo} alt="" />
                <h1><span>EV</span>Smart</h1>
            </div>

            {!isLoggedIn ? (

                <>
                    <div id={styles.links}>
                        <NavLink to="/" end>Home</NavLink>
                        <NavLink to="/features">Features</NavLink>
                        <NavLink to="/about">About</NavLink>
                    </div>

                    <div id={styles.btn}>
                        <NavLink to="/login">
                            <button id={styles.login}>
                                <IoMdLogIn /> Login
                            </button>
                        </NavLink>

                        <NavLink to="/register">
                            <button id={styles.register}>
                                <FaUserPlus /> Register
                            </button>
                        </NavLink>
                    </div>
                </>

            ) : (

                <>
                    <div className={styles.dashboardLinks}>

                        <NavLink to="/dashboard">
                            <FaThLarge /> Dashboard
                        </NavLink>

                        <NavLink to="/stations">
                            <FaChargingStation /> Stations
                        </NavLink>
                        <NavLink to="/batteries">
                            <FaBatteryFull /> Batteries
                        </NavLink>
                    </div>

                    <div className={styles.userActions}>
                        <button
                            className={styles.profileButton}
                            onClick={() => setShowProfile(!showProfile)}
                        >
                            <FaUser />
                        </button>

                        {showProfile && (
                            <div className={styles.profileDropdown}>

                                <h3>My Profile</h3>

                                <div className={styles.profileDetails}>
                                    <FaUser />
                                    <span>{user.username || "User"}</span>
                                </div>

                                <div className={styles.profileDetails}>
                                    <FaEnvelope />
                                    <span>{user.useremail || "No email"}</span>
                                </div>

                                <div className={styles.profileDetails}>
                                    <FaPhone />
                                    <span>{user.contact || "No contact"}</span>
                                </div>

                                <button
                                    className={styles.logoutButton}
                                    onClick={handleLogout}
                                >
                                    <FaSignOutAlt /> Logout
                                </button>

                            </div>
                        )}

                    </div>
                </>
            )}

        </nav>
    )
}

export default Navbar
