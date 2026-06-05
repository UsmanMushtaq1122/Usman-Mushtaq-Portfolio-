import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TextReveal = ({ text, className = '', style = {}, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const words = text.split(' ');

  return (
    <motion.span
      ref={ref}
      className={`text-reveal ${className}`}
      style={{ display: 'inline', ...style }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{
            display: 'inline-block',
            marginRight: '0.25em',
            opacity: 0,
            y: 30,
            rotateX: -40,
          }}
          animate={
            isInView
              ? { opacity: 1, y: 0, rotateX: 0 }
              : { opacity: 0, y: 30, rotateX: -40 }
          }
          transition={{
            duration: 0.5,
            delay: delay + i * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default TextReveal;
