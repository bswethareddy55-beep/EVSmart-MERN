import React from 'react'
import styles from './about.module.css'
import ev from '../../assets/ev.png'

const Who = () => {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.aboutLeft}>
        <img src={ev} alt="" />
      </div>
      <div className={styles.aboutRight}>
        <h2>Who We Are</h2>
        <h1>A Smarter Way to Manage <br /> <span>EV Batteries</span></h1>
        <p>EVSmart is an intelligent battery swapping management platfotm that connects electric vehicle users with battery swapping stations.</p>
        <p>Our platform allows users to check battery stock,monitor battery status, and explore available stations from one place.</p>
      </div>
    </div>
  )
}

export default Who
