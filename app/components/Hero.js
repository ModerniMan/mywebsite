'use client';

import { useLang } from '@/lib/LangContext';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPrint, FaPhone } from 'react-icons/fa';
import Image from 'next/image';

export default function Hero() {
  const { t, dir } = useLang();

  return (
    <section className="hero cv-header" id="hero">
      <div className="container">
        <motion.div
          className={`hero-content ${dir === 'rtl' ? 'hero-content-rtl' : 'hero-content-ltr'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-text">
            <motion.div
              className="cv-header-badges"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="hero-greeting">{t.hero.greeting}</span>
              <span className="cv-location">
                <FaMapMarkerAlt aria-hidden="true" />
                {t.hero.location}
              </span>
            </motion.div>

            <motion.h1
              className="hero-name"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {t.hero.name}
            </motion.h1>

            <motion.p
              className="hero-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {t.hero.title}
            </motion.p>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {t.hero.subtitle}
            </motion.p>

            <div className="cv-print-contacts">
              <span>lipaz@moderniman.co.il</span>
              <span>·</span>
              <span dir="ltr">053-219-1924</span>
              <span>·</span>
              <span>{t.hero.location}</span>
              <span>·</span>
              <span dir="ltr">github.com/ModerniMan</span>
              <span>·</span>
              <span dir="ltr">linkedin.com/in/lipaznussen</span>
            </div>

            <motion.div
              className="hero-buttons no-print"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <button type="button" onClick={() => window.print()} className="btn-primary">
                <FaPrint aria-hidden="true" />
                {t.hero.printPdf}
              </button>
              <a href="#contact" className="btn-secondary">{t.hero.contactCta}</a>
            </motion.div>

            <motion.div
              className="hero-socials no-print"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a href="mailto:lipaz@moderniman.co.il" className="social-link" aria-label="Email">
                <FaEnvelope />
              </a>
              <a href="tel:+972532191924" className="social-link" aria-label={t.contact.phone}>
                <FaPhone />
              </a>
              <a href="https://wa.me/972532191924" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="https://linkedin.com/in/lipaznussen" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="https://github.com/ModerniMan" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                <FaGithub />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <Image
              src="https://avatars.githubusercontent.com/u/18376581?v=4"
              alt="Lipaz Nussen"
              width={220}
              height={220}
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
