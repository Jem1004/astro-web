'use client';

import React, { useEffect, useState } from 'react';
import styles from './WhyChooseUs.module.scss';

const WhyChooseUs: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={`${styles.whyChooseUs} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <div className={styles.row}>
          {/* Left Column - Image */}
          <div className={styles.imageColumn}>
            <div className={styles.imageWrapper}>
              <img
                src="https://webmediadigital.com/storage/images/about.png"
                alt="Mengapa Memilih Kami"
                className={styles.image}
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className={styles.contentColumn}>
            <div className={styles.contentWrapper}>
              <div className={styles.sectionTitle}>
                <span className={styles.badge}>Kenali Perusahaan Kami Lebih Dekat</span>
                <h4 className={styles.title}>Mengapa Memilih Kami ?</h4>
                <p className={`${styles.description} ${styles.paraDesc}`}>
                  Kenyamanan customer merupakan prioritas utama kami dalam memberikan layanan,
                  solusi dari permasalahan customer menjadi tanggung jawab yang penuh bagi kami.
                </p>
                <p className={`${styles.description} ${styles.paraDesc} ${styles.mb0}`}>
                  Dalam pembuatan dan pengembangan perangkat lunak, kami selalu menjadikan permasalahan
                  yang dihadapi customer sebagai landasan dan konsep dasar dalam proses pengembangan.
                  Selain itu kami juga mengutamakan kualitas diatas kuantitas, demi menjaga kepercayaan
                  customer terhadap kami.
                </p>
              </div>

              {/* Feature Items */}
              <div className={styles.featureItem}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className={styles.featureContent}>
                  <h5>Professional</h5>
                  <p className={styles.featureDescription}>
                    Kami bekerja dan berkolaborasi bersama tim profesional untuk menciptakan perangkat
                    lunak yang optimal, handal dan mudah digunakan.
                  </p>
                </div>
              </div>

              <div className={styles.featureItem}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L3 9.27L9.91 8.26L12 2Z"
                          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M5 3L19 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M5 21L19 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className={styles.featureContent}>
                  <h5>Best Service</h5>
                  <p className={styles.featureDescription}>
                    Kami menyediakan layanan terbaik dalam pengembangan perangkat lunak guna menjawab
                    semua kebutuhan digital Anda.
                  </p>
                </div>
              </div>

              <div className={styles.featureItem}>
                <div className={styles.iconWrapper}>
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="none">
                    <path d="M21 11.5C21.0034 12.8199 20.6951 14.1219 20.1 15.3C19.3944 16.7118 18.3098 17.8992 16.9674 18.7293C15.6251 19.5594 14.0782 19.9994 12.5 20C11.1801 20.0035 9.87812 19.6951 8.7 19.1L3 21L4.9 15.3C4.30493 14.1219 3.99656 12.8199 4 11.5C4.00061 9.92179 4.44061 8.37488 5.27072 7.03258C6.10083 5.69028 7.28825 4.6056 8.7 3.90003C9.87812 3.30496 11.1801 2.99659 12.5 3.00003H13C15.0843 3.11502 17.053 3.99479 18.5291 5.47089C20.0052 6.94699 20.885 8.91568 21 11V11.5Z"
                          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className={styles.featureContent}>
                  <h5>Online Support</h5>
                  <p className={styles.featureDescription}>
                    Kami memberikan layanan online support yang responsif terhadap pertanyaan dan
                    permintaan bantuan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;