'use client';

import { useState, useEffect } from 'react';
import { useLang } from '@/lib/LangContext';
import { motion } from 'framer-motion';
import { FaPrint } from 'react-icons/fa';

export default function Navbar() {
  const { t, toggle, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const handlePrint = () => {
    setMobileOpen(false);
    window.print();
  };

  return (
    <motion.nav
      className={`navbar no-print ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container">
        <a href="#" className="nav-logo">LN</a>

        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          {links.map((l, i) => (
            <li key={i}>
              <a href={l.href} onClick={() => setMobileOpen(false)}>{l.label}</a>
            </li>
          ))}
          <li className="nav-actions">
            <button type="button" className="nav-print-btn" onClick={handlePrint} aria-label={t.hero.printPdf}>
              <FaPrint aria-hidden="true" />
              <span>{t.nav.printPdf}</span>
            </button>
            <button type="button" className="lang-toggle" onClick={toggle}>
              {lang === 'he' ? 'EN' : 'עב'}
            </button>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}
