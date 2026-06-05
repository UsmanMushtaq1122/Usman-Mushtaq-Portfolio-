import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AnimatedDivider = ({ className = '', style = {}, color = 'var(--cyan)' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div
      ref={ref}
      className={`animated-divider ${className}`}
      style={{
        width: '100%',
        height: 1,
        position: 'relative',
        margin: '60px 0',
        ...style,
      }}
    >
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          width: '100%',
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          transformOrigin: 'left',
          scaleX: 0,
        }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        style={{
          position: 'absolute',
          top: -3,
          left: '50%',
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: color,
          boxShadow: `0 0 12px ${color}`,
          x: '-50%',
          opacity: 0,
        }}
        animate={
          isInView
            ? { opacity: 1, x: ['-50%', 'calc(100% - 50%)'], transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }
            : { opacity: 0 }
        }
      />
    </div>
  );
};

export default AnimatedDivider;
