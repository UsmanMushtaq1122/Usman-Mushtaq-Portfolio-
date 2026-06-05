import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="scroll-progress"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: 'linear-gradient(90deg, var(--cyan), var(--violet), var(--pink))',
        transformOrigin: '0%',
        scaleX,
        zIndex: 10001,
        boxShadow: '0 0 12px rgba(0,212,255,0.5), 0 0 24px rgba(124,58,237,0.3)',
      }}
    />
  );
};

export default ScrollProgress;
