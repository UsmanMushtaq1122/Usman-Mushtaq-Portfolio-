import React, { useEffect, useState } from 'react';

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Increment progress bar
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          // Start fade-out after a short pause
          setTimeout(() => {
            setFading(true);
            setTimeout(onComplete, 600);
          }, 200);
          return 100;
        }
        // Accelerate near the end
        const step = prev < 70 ? 3 : prev < 90 ? 2 : 1;
        return Math.min(prev + step, 100);
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--bg)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      {/* Ambient orbs */}
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'rgba(0,212,255,0.06)', filter: 'blur(80px)', top: '20%', left: '30%', animation: 'orb-drift 8s ease-in-out infinite' }} />
      <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'rgba(124,58,237,0.08)', filter: 'blur(60px)', bottom: '25%', right: '30%', animation: 'orb-drift 10s ease-in-out infinite reverse' }} />

      {/* Logo */}
      <div style={{ textAlign: 'center', animation: 'fadeUp 0.6s ease both' }}>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 8vw, 3.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
          }}
        >
          &lt;<span style={{ color: 'var(--cyan)' }}>Usman</span> Dev/&gt;
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: '0.875rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            animation: 'fadeIn 0.6s ease 0.3s both',
          }}
        >
          Full-Stack Developer
        </div>
      </div>

      {/* Loading bar */}
      <div
        style={{
          width: 'min(320px, 80vw)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          animation: 'fadeIn 0.6s ease 0.4s both',
        }}
      >
        <div
          style={{
            height: 3,
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 2,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              borderRadius: 2,
              background: 'linear-gradient(90deg, var(--cyan), var(--violet), var(--pink))',
              transition: 'width 0.1s linear',
              boxShadow: '0 0 16px rgba(0,212,255,0.5)',
            }}
          />
          {/* Shimmer on the bar */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.2s ease infinite',
              borderRadius: 2,
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.75rem',
            color: 'var(--faint)',
            letterSpacing: '0.05em',
          }}
        >
          <span>Loading experience</span>
          <span style={{ color: 'var(--cyan)', fontWeight: 500 }}>{progress}%</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
