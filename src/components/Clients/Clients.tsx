'use client';

import React, { useEffect, useState } from 'react';
import styles from './Clients.module.scss';

const Clients: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  const clients = [
    { id: 1, name: 'Perenas', image: 'https://webmediadigital.com/storage/images/clients/perpenas.webp' },
    { id: 2, name: 'Poliwangi', image: 'https://webmediadigital.com/storage/images/clients/poliwangi.webp' },
    { id: 3, name: 'Untag', image: 'https://webmediadigital.com/storage/images/clients/untag.webp' },
    { id: 4, name: 'Baluran', image: 'https://webmediadigital.com/storage/images/clients/baluran.webp' },
    { id: 5, name: 'Dispusip Bwi', image: 'https://webmediadigital.com/storage/images/clients/dispusip-bwi.webp' },
    { id: 6, name: 'Inetmedia', image: 'https://webmediadigital.com/storage/images/clients/inetmedia.webp' },
    { id: 7, name: 'Sman1 Cluring', image: 'https://webmediadigital.com/storage/images/clients/sman1cluring.webp' },
    { id: 8, name: 'Stikom', image: 'https://webmediadigital.com/storage/images/clients/stikom.webp' },
    { id: 9, name: 'Smk17 Muncar', image: 'https://webmediadigital.com/storage/images/clients/smk17muncar.webp' },
    { id: 10, name: 'Smuhero', image: 'https://webmediadigital.com/storage/images/clients/smuhero.webp' },
    { id: 11, name: 'Muhi', image: 'https://webmediadigital.com/storage/images/clients/muhi.webp' },
    { id: 12, name: 'Smkn1 Bwi', image: 'https://webmediadigital.com/storage/images/clients/smkn1bwi.webp' },
    { id: 13, name: 'Polije', image: 'https://webmediadigital.com/storage/images/clients/polije.webp' },
    { id: 14, name: 'Batukota', image: 'https://webmediadigital.com/storage/images/clients/batukota.webp' },
    { id: 15, name: 'Bwi', image: 'https://webmediadigital.com/storage/images/clients/bwi.webp' },
    { id: 16, name: 'Kalibaru', image: 'https://webmediadigital.com/storage/images/clients/kalibaru.webp' },
    { id: 17, name: 'Pens', image: 'https://webmediadigital.com/storage/images/clients/pens.webp' },
    { id: 18, name: 'Neo', image: 'https://webmediadigital.com/storage/images/clients/neo.webp' }
  ];

  return (
    <section className={`${styles.clients} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <div className={styles.clientsGrid}>
          {clients.map((client, index) => (
            <div
              key={client.id}
              className={`${styles.clientItem} ${isVisible ? styles.visible : ''}`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <img
                src={client.image}
                alt={client.name}
                className={styles.clientImage}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;