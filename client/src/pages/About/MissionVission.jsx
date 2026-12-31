
import React from 'react';
import styles from './about.module.css';

import { FaBullseye, FaEye } from 'react-icons/fa';

const MissionVision = () => {
    return (
        <section className={styles.missionSection}>

            <div className={styles.missionContainer}>

                {/* Mission Card */}
                <div className={styles.missionCard}>

                    <div className={styles.iconBox}>
                        <FaBullseye />
                    </div>

                    <div className={styles.content}>
                        <h2>Our Mission</h2>

                        <p>
                            To simplify electric vehicle battery swapping
                            through smart technology, accessible information,
                            and efficient battery management.
                        </p>
                    </div>

                </div>

                {/* Vision Card */}
                <div className={styles.missionCard}>

                    <div className={styles.iconBox}>
                        <FaEye />
                    </div>

                    <div className={styles.content}>
                        <h2>Our Vision</h2>

                        <p>
                            To create a smarter and more sustainable electric
                            mobility experience by making battery swapping
                            convenient and accessible.
                        </p>
                    </div>

                </div>

            </div>

        </section>
    );
};

export default MissionVision;
