
import React from 'react';
import styles from './about.module.css';
import {FaBatteryHalf,FaBolt,FaMapMarkerAlt,FaLaptop} from 'react-icons/fa';

const Problem = () => {

    const problems = [
        {
            icon: <FaBatteryHalf />,
            title: "Battery Stock Visibility",
            description: "Check battery availability before visiting a station."
        },
        {
            icon: <FaBolt />,
            title: "Battery Status Info",
            description: "View batteries as available, charging, or in use."
        },
        {
            icon: <FaMapMarkerAlt />,
            title: "Station Selection",
            description: "Choose a station and plan your visit easily."
        },
        {
            icon: <FaLaptop />,
            title: "Simple & Centralized",
            description: "Access all important battery information in one platform."
        }
    ];

    return (
        <section className={styles.problemSection}>

            <div className={styles.problemHeader}>

                <span>The Problem We Solve</span>

                <h2>
                    Making Battery Swapping More Convenient
                </h2>

                <p>
                    Traditional battery swapping can involve uncertainty
                    about battery availability and unnecessary waiting at stations.
                    <br />
                    EVSmart addresses these challenges by providing:
                </p>

            </div>

            <div className={styles.problemContainer}>

                {problems.map((item, index) => (
                    <div className={styles.problemCard} key={index}>

                        <div className={styles.iconCircle}>
                            {item.icon}
                        </div>

                        <div className={styles.cardContent}>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
};

export default Problem;
