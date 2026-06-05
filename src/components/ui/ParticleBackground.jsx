import React, { useMemo } from 'react';

const ParticleBackground = () => {
  const particles = useMemo(() => {
    const items = [];
    const count = 50;
    for (let i = 0; i < count; i++) {
      const size = Math.random() * 3 + 1;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const delay = Math.random() * 10;
      const duration = Math.random() * 15 + 10;
      const opacity = Math.random() * 0.4 + 0.1;
      items.push({
        id: i,
        style: {
          position: 'absolute',
          left: `${x}%`,
          top: `${y}%`,
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: '50%',
          background: `rgba(0, 212, 255, ${opacity})`,
          boxShadow: `0 0 ${size * 2}px rgba(0, 212, 255, ${opacity * 0.5})`,
          animation: `float ${duration}s ease-in-out ${delay}s infinite`,
          pointerEvents: 'none',
        },
      });
    }
    return items;
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {particles.map((p) => (
        <div key={p.id} style={p.style} />
      ))}
    </div>
  );
};

export default ParticleBackground;
