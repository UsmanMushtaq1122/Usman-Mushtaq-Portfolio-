import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ activeSection, scrollToSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`nav ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav-inner">
          <motion.div
            className="nav-logo"
            onClick={() => scrollToSection("home")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            &lt;<span>Usman</span> Dev/&gt;
          </motion.div>
          <ul className="nav-links">
            {navItems.map((item, i) => (
              <motion.li
                key={item}
                className={`nav-link nav-link-animated ${activeSection === item.toLowerCase() ? "active" : ""}`}
                onClick={() => scrollToSection(item.toLowerCase())}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.li>
            ))}
          </ul>
          <motion.button
            className="nav-cta"
            onClick={() => scrollToSection("contact")}
            whileHover={{ scale: 1.05, boxShadow: '0 8px 24px rgba(0,212,255,0.3)' }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Talk
          </motion.button>
          <motion.div
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <span style={{ transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "" }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "" }} />
          </motion.div>
        </div>
      </motion.nav>
      
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu open"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item, i) => (
              <motion.div
                key={item}
                className={`mobile-nav-link ${activeSection === item.toLowerCase() ? "active" : ""}`}
                onClick={() => { scrollToSection(item.toLowerCase()); setMenuOpen(false); }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {item}
              </motion.div>
            ))}
            <motion.button
              className="btn-primary"
              style={{ marginTop: 8, width: "100%", justifyContent: "center" }}
              onClick={() => { scrollToSection("contact"); setMenuOpen(false); }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Let's Talk
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
