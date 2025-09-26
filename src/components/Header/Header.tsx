'use client';

import { useState, useEffect } from 'react';
import styles from './Header.module.scss';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLayananOpen, setIsLayananOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const layananItems = [
    { name: 'Web Application', href: '/layanan/web-application' },
    { name: 'Website', href: '/layanan/website' },
    { name: 'Mobile Application', href: '/layanan/mobile-application' }
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          <span className={styles.logoText}>
            ASTRO <span className={styles.logoAccent}>DIGITAL SOLUTION</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <a href="/" className={styles.navLink}>Home</a>
            </li>
            
            <li 
              className={`${styles.navItem} ${styles.dropdown}`}
              onMouseEnter={() => setIsLayananOpen(true)}
              onMouseLeave={() => setIsLayananOpen(false)}
            >
              <a href="/layanan" className={styles.navLink}>
                Layanan
                <svg 
                  className={`${styles.dropdownIcon} ${isLayananOpen ? styles.rotated : ''}`}
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none"
                >
                  <path 
                    d="M6 9L12 15L18 9" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              
              <div className={`${styles.dropdownMenu} ${isLayananOpen ? styles.show : ''}`}>
                {layananItems.map((item, index) => (
                  <a 
                    key={index}
                    href={item.href} 
                    className={styles.dropdownItem}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </li>
            
            <li className={styles.navItem}>
              <a href="/portofolio" className={styles.navLink}>Portofolio</a>
            </li>
            
            <li className={styles.navItem}>
              <a href="/tentang-kami" className={styles.navLink}>Tentang Kami</a>
            </li>
            
            <li className={styles.navItem}>
              <a href="/kontak" className={styles.navLink}>Kontak</a>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className={styles.mobileMenuButton}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <span className={`${styles.hamburger} ${isMobileMenuOpen ? styles.active : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        {/* Mobile Navigation */}
        <div className={`${styles.mobileNav} ${isMobileMenuOpen ? styles.open : ''}`}>
          <ul className={styles.mobileNavList}>
            <li className={styles.mobileNavItem}>
              <a href="/" className={styles.mobileNavLink}>Home</a>
            </li>
            
            <li className={styles.mobileNavItem}>
              <button 
                className={styles.mobileDropdownToggle}
                onClick={() => setIsLayananOpen(!isLayananOpen)}
              >
                Layanan
                <svg 
                  className={`${styles.dropdownIcon} ${isLayananOpen ? styles.rotated : ''}`}
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none"
                >
                  <path 
                    d="M6 9L12 15L18 9" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              
              <div className={`${styles.mobileDropdownMenu} ${isLayananOpen ? styles.show : ''}`}>
                {layananItems.map((item, index) => (
                  <a 
                    key={index}
                    href={item.href} 
                    className={styles.mobileDropdownItem}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </li>
            
            <li className={styles.mobileNavItem}>
              <a href="/portofolio" className={styles.mobileNavLink}>Portofolio</a>
            </li>
            
            <li className={styles.mobileNavItem}>
              <a href="/tentang-kami" className={styles.mobileNavLink}>Tentang Kami</a>
            </li>
            
            <li className={styles.mobileNavItem}>
              <a href="/kontak" className={styles.mobileNavLink}>Kontak</a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;