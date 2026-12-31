import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './footer.module.css'

const Footer = () => {
  return (
    
    <footer className={styles.footer}>
    <div className={styles.footerTop}>
        <h2>EV<span>Smart</span></h2>

        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/features">Features</NavLink>
            <NavLink to="/about">About</NavLink>
        </nav>
    </div>

    <p>
        Smart swaps, better tomorrow. Power your EV journey with EVSmart.
    </p>

    <hr />

    <p className={styles.copyright}>
        © 2026 EVSmart. All rights reserved.
    </p>
    </footer>

  )
}

export default Footer
