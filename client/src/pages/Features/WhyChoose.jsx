import React from 'react';
import styles from './features.module.css';
import { FaClock } from "react-icons/fa";
import { FaLeaf } from "react-icons/fa";
import { FaMotorcycle } from "react-icons/fa";

const WhyChoose = () => {

    const features = [
        {
            id: 1,
            icon: <FaClock />,
            title: "Save Time",
            description: "Check availability and reserve in advance to save valuable time at the station."
        },
        {
            id: 2,
            icon: <FaMotorcycle />,
            title: "Convenient Mobility",
            description: "Enjoy seamless battery swaps and uninterrupted journeys every day."
        },
        {
            id: 3,
            icon: <FaLeaf />,
            title: "Smart & Sustainable",
            description: "Promoting eco-friendly commuting with intelligent battery management and efficient solutions."
        }
    ];

    return (
        <section className={styles.featureSection}>
            <h2 className={styles.heading}>Why Choose EVSmart?</h2>
            <div className={styles.underline}></div>
            <div className={styles.featureContainer}>
                {features.map((feature) => (
                    <div className={styles.featureCard} key={feature.id}>
                        <div className={styles.iconCircle}>{feature.icon}</div>
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default WhyChoose;
