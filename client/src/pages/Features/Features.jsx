import React from 'react'
import styles from './features.module.css'
import FeatureCards from './FeatureCards';
import Dashboard from './Dashboard';
import WhyChoose from './WhyChoose';
import GetStarted from './GetStarted';
import Footer from '../../component/Footer';

const Features = () => {
    

  return (
    <div className={styles.featuresContainer}>
      <div className={styles.container}>
        <h3>FEATURES</h3>
        <h1>Powerful Features for Smarter <span>EV Mobility</span></h1>
        <p>EVSmart brings intelligence to your EV journey. Discover Smarter features that make battery swapping faster, easier and more reliable.</p>
      </div>
      <FeatureCards/>
      <Dashboard/>
      <WhyChoose/>
      <GetStarted/>
      <Footer/>
    </div>
  )
}

export default Features
