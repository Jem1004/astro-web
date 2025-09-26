'use client';

import React, { useEffect, useState } from 'react';
import styles from './OurWorks.module.scss';

const OurWorks: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const projects = [
    {
      id: 1,
      category: 'Web Application',
      categoryColor: 'primary',
      title: 'WA Gateway Dinas Perpustakaan dan Kearsipan Kota Batu',
      description: 'WhatsApp Gateway adalah sebuah aplikasi otomasi pengiriman...',
      image: 'https://webmediadigital.com/storage/images/portfolios/thumbnail/wagateway.png',
      link: '#'
    },
    {
      id: 2,
      category: 'Mobile Application',
      categoryColor: 'secondary',
      title: 'Perpustakaan Mobile Dinas Perpustakaan dan Kearsipan Banyuwangi',
      description: 'Perpustakaan mobile adalah aplikasi perpustakaan milik Din...',
      image: 'https://webmediadigital.com/storage/images/portfolios/thumbnail/dispusip.png',
      link: '#'
    },
    {
      id: 3,
      category: 'Web Application',
      categoryColor: 'primary',
      title: 'e-Billing (Sistem Manajemen Administrasi dan Pembayaran Siswa)',
      description: 'e-Billing adalah aplikasi manajemen administrasi keuangan ...',
      image: 'https://webmediadigital.com/storage/images/portfolios/thumbnail/ebills.png',
      link: '#'
    },
    {
      id: 4,
      category: 'Web Application',
      categoryColor: 'primary',
      title: 'Learning Management System (LMS) / E-Learning',
      description: 'Learning Management System (LMS) atau biasa di sebut denga...',
      image: 'https://webmediadigital.com/storage/images/portfolios/thumbnail/elearning.png',
      link: '#'
    },
    {
      id: 5,
      category: 'Web Application',
      categoryColor: 'primary',
      title: 'Sistem Informasi Manajemen Keuangan (Akuntansi) INETMedia',
      description: 'Sistem Informasi Manajemen Keuangan (Akuntansi) PT. Ikhlas...',
      image: 'https://webmediadigital.com/storage/images/portfolios/thumbnail/akuntansi.png',
      link: '#'
    },
    {
      id: 6,
      category: 'Web Application',
      categoryColor: 'primary',
      title: 'Sistem Informasi Barang Milik Negara',
      description: 'Sistem Informasi Barang Milik Negara Politeknik Negeri Ban...',
      image: 'https://webmediadigital.com/storage/images/portfolios/thumbnail/bmn.png',
      link: '#'
    }
  ];

  return (
    <section className={`${styles.ourWorks} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.container}>
        {/* Header Section */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <div className={styles.sectionTitle}>
              <h6 className={styles.subtitle}>Pekerjaan Kami</h6>
              <h4 className={styles.title}>
                Proyek Yang Telah <br />
                Kami Kerjakan
              </h4>
            </div>
          </div>

          <div className={styles.headerRight}>
            <div className={styles.sectionDescription}>
              <p className={styles.description}>
                <span className={styles.highlight}>Kami</span> berfokus untuk menciptakan produk dan solusi terbaik
                dalam bidang teknologi guna mempermudah pekerjaan dan meningkatkan produktivitas Anda.
                Tim kami selalu memberikan solusi terbaik bagi transfomasi digital bisnis perusahaan.
              </p>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`${styles.projectCard} ${isVisible ? styles.visible : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={styles.card}>
                <div className={styles.imageWrapper}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className={styles.projectImage}
                  />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.content}>
                    <span className={`${styles.badge} ${styles[project.categoryColor]}`}>
                      {project.category}
                    </span>
                    <h5 className={styles.projectTitle}>
                      <a href={project.link} className={styles.titleLink}>
                        {project.title}
                      </a>
                    </h5>
                    <p className={styles.projectDescription}>
                      {project.description}
                    </p>
                    <a href={project.link} className={styles.readMore}>
                      Selengkapnya
                      <svg className={styles.arrowIcon} viewBox="0 0 24 24" fill="none">
                        <path
                          d="M9 18L15 12L9 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className={styles.viewMoreContainer}>
          <div className={styles.viewMoreWrapper}>
            <a href="#" className={styles.viewMoreButton}>
              Lihat Selengkapnya
              <svg className={styles.buttonIcon} viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 17L17 7M17 7H7M17 7V17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurWorks;