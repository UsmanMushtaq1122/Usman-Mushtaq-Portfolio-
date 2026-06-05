import React from 'react';
import { motion } from 'framer-motion';

const Footer = ({ data }) => {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.p
        className="footer-text"
        whileHover={{ color: 'var(--cyan)' }}
        transition={{ duration: 0.3 }}
      >
        Designed & Built by <span>{data.name}</span> · {new Date().getFullYear()}
      </motion.p>
    </motion.footer>
  );
};

export default Footer;
