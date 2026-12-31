import React from 'react'
import styles from './about.module.css'
import Who from './Who'
import Problem from './Problem'
import MissionVision from './MissionVission'
import Difference from './Difference'
import Footer from '../../component/Footer'

const About = () => {
  return (
    <div className={styles.main}>
      <div className={styles.bgContainer}>
        <h3>About EVSmart</h3>
        <h1>Powering Smarter <span>Electric Mobility</span></h1>
        <p>EVSmart is designed to transform the way electric vehicle users access battery swapping services.With smart battery tracking and station availability information, we make every EV journey easier, faster, and more convenient.</p>
      </div>
      <Who/>
      <Problem/>
      <MissionVision/>
      <Difference/>
      <Footer/>
    </div>
  )
}

export default About
