'use client';

import React, { useEffect, useState } from 'react';
import styles from './CompanyGrowth.module.scss';

const CompanyGrowth: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [stats, setStats] = useState({
    projects: 0,
    clients: 0,
    cities: 0
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    // Animate stats when visible
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = duration / steps;

      let step = 0;
      const interval = setInterval(() => {
        step++;
        const progress = step / steps;

        setStats({
          projects: Math.floor(20 * progress),
          clients: Math.floor(20 * progress),
          cities: Math.floor(6 * progress)
        });

        if (step >= steps) {
          clearInterval(interval);
          setStats({ projects: 20, clients: 20, cities: 6 });
        }
      }, increment);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [isVisible]);

  return (
    <section className={`${styles.companyGrowth} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <div className={styles.row}>
          {/* Left Column - Stats */}
          <div className={styles.statsColumn}>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                    <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                    <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                    <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <div className={styles.statContent}>
                  <h3 className={styles.statNumber}>{stats.projects}+</h3>
                  <p className={styles.statLabel}>Proyek Sukses</p>
                </div>
              </div>

              <div className={styles.statCard}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
                    <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 11C18.2091 11 20 9.20914 20 7C20 4.79086 18.2091 3 16 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className={styles.statContent}>
                  <h3 className={styles.statNumber}>{stats.clients}+</h3>
                  <p className={styles.statLabel}>Klien</p>
                </div>
              </div>

              <div className={styles.statCard}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
                    <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className={styles.statContent}>
                  <h3 className={styles.statNumber}>{stats.cities}</h3>
                  <p className={styles.statLabel}>Kota / Kabupaten</p>
                </div>
              </div>

              <div className={styles.statCard}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
                    <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9 22V12H15V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className={styles.statContent}>
                  <h4 className={styles.officeTitle}>Office</h4>
                  <p className={styles.officeLocation}>Banyuwangi, Jawa Timur, Indonesia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className={styles.contentColumn}>
            <div className={styles.contentWrapper}>
              <h2 className={styles.title}>Pertumbuhan Perusahaan Kami</h2>
              <p className={styles.description}>
                Web Media Solusi Digital telah merancang dan mengembangkan perangkat lunak sejak tahun 2019.
                Kami telah bekerja berdampingan dengan puluhan klien dari berbagai wilayah di Indonesia.
                Sebagai vendor penyedia layanan Teknologi Informasi di Indonesia, kami terus melebarkan sayap
                kami untuk menjangkau target market yang lebih luas lagi dengan meningkatkan kualitas layanan
                dan produktivitas kerja tim spesialis kami. Kami berkantor pusat di Banyuwangi, Jawa Timur, Indonesia.
              </p>
              <button className={styles.ctaButton}>
                Selengkapnya
                <svg className={styles.arrowIcon} viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Second Section - Call to Action */}
      <div className={`${styles.ctaSection} ${isVisible ? styles.visible : ''}`}>
        <div className={styles.container}>
          <div className={styles.ctaRow}>
            <div className={styles.ctaImageColumn}>
              <img
                src="https://webmediadigital.com/frontend/images/illustrator/svg/start.svg"
                alt="Start your project"
                className={styles.ctaImage}
              />
            </div>
            <div className={styles.ctaContentColumn}>
              <div className={styles.ctaContentWrapper}>
                <h2 className={styles.ctaTitle}>
                  Wujudkan impian Anda<br />menjadi kenyataan!
                </h2>
                <p className={styles.ctaDescription}>
                  Sampaikan ide proyek Anda kepada kami, tim kami siap berdiskusi dan membantu Anda
                  untuk mewujudkannya.
                </p>
                <div className={styles.ctaButtonWrapper}>
                  <button className={styles.primaryButton}>
                    Diskusikan Sekarang
                    <svg className={styles.buttonArrowIcon} viewBox="0 0 24 24" fill="none">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyGrowth;