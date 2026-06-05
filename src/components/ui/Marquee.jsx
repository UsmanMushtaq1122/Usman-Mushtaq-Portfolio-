import React from 'react';
import { motion } from 'framer-motion';

const Marquee = ({ text, speed = 30, className = '', style = {}, direction = 'left' }) => {
  const repeatedText = Array(8).fill(text).join('    •    ');

  return (
    <div
      className={`marquee-container ${className}`}
      style={{
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        width: '100%',
        ...style,
      }}
    >
      <motion.div
        style={{ display: 'inline-block' }}
        animate={{
          x: direction === 'left' ? ['-100%', '0%'] : ['0%', '-100%'],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <span
          style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 800,
            fontFamily: 'var(--font-display)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.08)',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}
        >
          {repeatedText}
        </span>
      </motion.div>
    </div>
  );
};

export default Marquee;
