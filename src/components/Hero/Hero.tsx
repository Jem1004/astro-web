'use client';

import React, { useEffect, useState } from 'react';
import styles from './Hero.module.scss';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={`${styles.heroImage} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.group42}>
        <div className={styles.autoWrapper}>
          <h1 className={`${styles.aStrodigitalsolution3} ${styles.animateSlideUp}`}>
            <span className={styles.aStrodigitalsolution}>ASTRO DIGITAL </span>
            <span className={styles.aStrodigitalsolution2}>SOLUTION</span>
          </h1>
          <h2 className={`${styles.transformasiDigitalU} ${styles.animateSlideUp} ${styles.delay1}`}>
            Transformasi Digital untuk Bisnis Anda 🚀
          </h2>
          <p className={`${styles.solusiDigitalModernU} ${styles.animateFadeIn} ${styles.delay2}`}>
            Solusi digital modern untuk website, aplikasi, dan strategi marketing
            <br />
            yang siap membantu bisnis Anda tumbuh lebih cepat.
          </p>
        </div>
        <button className={`${styles.rectangle4} ${styles.animateSlideUp} ${styles.delay3}`}>
          <span className={styles.hubungiKami}>Hubungi Kami</span>
          <span className={styles.buttonArrow}>→</span>
        </button>
      </div>
      <div className={`${styles.logoContainer} ${styles.animateFloat}`}>
        <img 
          src="/astro-logo.png" 
          alt="Astro Digital Solution Logo" 
          className={styles.aStrohitam1} 
        />
      </div>
    </section>
  );
};

export default Hero;