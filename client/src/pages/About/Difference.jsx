
import React from 'react';
import styles from './about.module.css';

import {FaChartBar,FaCalendarCheck,FaLayerGroup,FaLeaf} from 'react-icons/fa';

const Difference = () => {

    const features = [
        {
            icon: <FaChartBar />,
            title: <>Smart Battery<br />Monitoring</>,
            description: "Get battery stock information at selected stations."
        },
        {
            icon: <FaCalendarCheck />,
            title: <>Better<br />Planning</>,
            description: "Check battery availability before travelling."
        },
        {
            icon: <FaLayerGroup />,
            title: <>Simple<br />Experience</>,
            description: "Access important battery information through one platform."
        },
        {
            icon: <FaLeaf />,
            title: <>Green<br />Mobility</>,
            description: "Support the growth of electric transportation for a cleaner tomorrow."
        }
    ];

    return (
        <section className={styles.differenceSection}>

            <h2 className={styles.heading}>
                What Makes <span>EVSmart</span> Different?
            </h2>

            <div className={styles.differenceContainer}>

                {features.map((feature, index) => (
                    <div className={styles.differenceCard} key={index}>

                        <div className={styles.iconBox}>
                            {feature.icon}
                        </div>

                        <h3>{feature.title}</h3>

                        <p>{feature.description}</p>

                    </div>
                ))}

            </div>

        </section>
    );
};

export default Difference;
