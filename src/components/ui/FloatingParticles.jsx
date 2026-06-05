import React, { useMemo } from 'react';

const COLORS = [
  'rgba(0,212,255,VAL)',
  'rgba(124,58,237,VAL)',
  'rgba(244,114,182,VAL)',
  'rgba(16,185,129,VAL)',
];

const FloatingParticles = ({ count = 24 }) => {
  const particles = useMemo(() =>
    Array.from({ length: count }, (_, i) => {
      const color = COLORS[i % COLORS.length].replace('VAL', (Math.random() * 0.5 + 0.3).toFixed(2));
      const size = Math.random() * 3 + 1;
      return {
        id: i,
        size,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        dur: `${Math.random() * 12 + 8}s`,
        delay: `${-(Math.random() * 12)}s`,
        tx: `${(Math.random() - 0.5) * 60}px`,
        ty: `${-(Math.random() * 60 + 20)}px`,
        color,
      };
    }), [count]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
            '--particle-color': p.color,
            '--dur': p.dur,
            '--delay': p.delay,
            '--tx': p.tx,
            '--ty': p.ty,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
