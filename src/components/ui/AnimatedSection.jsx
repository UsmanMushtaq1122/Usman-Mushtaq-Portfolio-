import React, { useRef, useEffect, forwardRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Note: We remove Framer Motion variants here and instead use GSAP ScrollTrigger.
export const itemVariants = {}; // Keep empty export for compatibility if any file still imports it

const AnimatedSection = forwardRef(({ id, className = 'section', delay = 0, style = {}, children }, forwardedRef) => {
  const internalRef = useRef(null);

  // Use callback ref to support both internal and forwarded refs
  const setRef = (node) => {
    internalRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  useEffect(() => {
    const el = internalRef.current;
    if (typeof window === 'undefined' || !el) return;

    // Make sure ScrollTrigger is available
    if (!gsap.plugins?.scrollTrigger && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 0, y: 50 });
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <section
      id={id}
      className={className}
      ref={setRef}
      style={style}
    >
      {children}
    </section>
  );
});

AnimatedSection.displayName = 'AnimatedSection';

export default AnimatedSection;
