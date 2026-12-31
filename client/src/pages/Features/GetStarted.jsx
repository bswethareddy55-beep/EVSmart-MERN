
import React from 'react';
import styles from './features.module.css';
import { NavLink } from 'react-router-dom';
import { FaBolt, FaArrowRight, FaLeaf } from 'react-icons/fa';

const GetStarted = () => {
    return (
        <section className={styles.ctaSection}>
            <div className={styles.ctaBox}>
                <div className={styles.batteryContainer}>
                    <FaLeaf className={styles.leafLeft} />
                    <FaLeaf className={styles.leafRight} />
                    <div className={styles.battery}>
                        <div className={styles.batteryTop}></div>
                        <FaBolt className={styles.bolt} />
                    </div>
                    <div className={styles.batteryRing}></div>
                </div>
                <div className={styles.ctaContent}>
                    <h2>Ready to Experience Smarter<span>Battery Swapping?</span></h2>
                    <p>Join EVSmart today and make your electric journey smarter, faster and more convenient.
                    </p>
                </div>
                <div className={styles.ctaButton}>
                    <NavLink to="/register">Get Started <FaArrowRight /></NavLink>
                </div>
            </div>
        </section>
    );
};

export default GetStarted;
