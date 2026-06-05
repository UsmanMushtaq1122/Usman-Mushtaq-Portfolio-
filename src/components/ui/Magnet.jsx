import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';

const Magnet = ({ children, className = '', style = {}, power = 0.5 }) => {
  const magnetRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!magnetRef.current || !isHovered) {
      if (magnetRef.current) {
        gsap.to(magnetRef.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
      }
      return;
    }

    const mouseMove = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = magnetRef.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distX = (clientX - centerX) * power;
      const distY = (clientY - centerY) * power;

      gsap.to(magnetRef.current, {
        x: distX,
        y: distY,
        duration: 0.5,
        ease: 'power3.out',
      });
    };

    window.addEventListener('mousemove', mouseMove);
    return () => window.removeEventListener('mousemove', mouseMove);
  }, [isHovered, power]);

  return (
    <div
      ref={magnetRef}
      className={`magnetic-wrapper ${className}`}
      style={{ display: 'inline-block', cursor: 'pointer', ...style }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </div>
  );
};

export default Magnet;
