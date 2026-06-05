import React from 'react';

/**
 * SkeletonBlock — generic shimmer rectangle for loading states
 */
export const SkeletonBlock = ({ width = '100%', height = 20, radius = 8, style = {} }) => (
  <div
    style={{
      width,
      height,
      borderRadius: radius,
      background: 'var(--surface2)',
      overflow: 'hidden',
      position: 'relative',
      ...style,
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s ease infinite',
      }}
    />
  </div>
);

/**
 * SkeletonCard — used for project/about card skeleton
 */
export const SkeletonCard = () => (
  <div
    style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 20,
      overflow: 'hidden',
      padding: 0,
    }}
  >
    {/* Image placeholder */}
    <SkeletonBlock height={200} radius={0} />
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <SkeletonBlock width="40%" height={14} />
      <SkeletonBlock width="70%" height={20} radius={6} />
      <SkeletonBlock height={14} />
      <SkeletonBlock width="90%" height={14} />
    </div>
  </div>
);

/**
 * SectionFallback — centered spinner shown while a lazy section loads
 */
export const SectionFallback = () => (
  <div
    style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 20,
    }}
  >
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        border: '3px solid var(--border2)',
        borderTopColor: 'var(--cyan)',
        animation: 'spin-slow 0.8s linear infinite',
      }}
    />
    <span style={{ fontSize: '0.8125rem', color: 'var(--faint)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
      Loading…
    </span>
  </div>
);

export default SkeletonBlock;
