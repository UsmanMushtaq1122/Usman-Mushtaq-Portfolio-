import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import AnimatedSection from '../ui/AnimatedSection';
import SpotlightCard from '../ui/SpotlightCard';
import { staggerContainer, fadeInUp, scaleIn } from '../ui/variants';

const ProjectPreview = ({ activeProject }) => {
  const previewRef = useRef(null);

  const setPreviewRef = (node) => {
    if (node) {
      previewRef.current = node;
      const xTo = gsap.quickTo(node, "x", { duration: 0.4, ease: "power3" });
      const yTo = gsap.quickTo(node, "y", { duration: 0.4, ease: "power3" });

      const movePreview = (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };

      window.addEventListener('mousemove', movePreview);
      node._moveCleanup = () => window.removeEventListener('mousemove', movePreview);
    } else if (previewRef.current && previewRef.current._moveCleanup) {
      previewRef.current._moveCleanup();
    }
  };

  useEffect(() => {
    return () => {
      if (previewRef.current && previewRef.current._moveCleanup) {
        previewRef.current._moveCleanup();
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {activeProject && (
        <motion.div
          ref={setPreviewRef}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: 250,
            height: 250,
            borderRadius: '50%',
            pointerEvents: 'none',
            zIndex: 999,
            transform: 'translate(-50%, -50%)',
            background: activeProject.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '6rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {activeProject.icon}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const TiltProjectCard = React.forwardRef(({ children, className, onHoverEnter, onHoverLeave }, forwardedRef) => {
  const internalRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const setRefs = (node) => {
    internalRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  const onMouseMove = (e) => {
    if (!internalRef.current) return;
    const rect = internalRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: cy * -10, y: cx * 10 });
  };

  return (
    <SpotlightCard className={className}>
      <motion.div
        ref={setRefs}
        onMouseMove={onMouseMove}
        onMouseEnter={() => { setHovered(true); onHoverEnter && onHoverEnter(); }}
        onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); onHoverLeave && onHoverLeave(); }}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          scale: hovered ? 1.02 : 1,
          y: hovered ? -8 : 0,
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        style={{ perspective: 900, transformStyle: 'preserve-3d', position: 'relative', zIndex: hovered ? 10 : 1 }}
      >
        {children}
      </motion.div>
    </SpotlightCard>
  );
});

TiltProjectCard.displayName = 'TiltProjectCard';

const filters = ['All', 'React', 'Node.js', 'Next.js', 'TypeScript'];

const Projects = ({ data }) => {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = data.projects.filter(
    (p) => filter === 'All' || p.tags.some((t) => t.includes(filter))
  );

  return (
    <>
      <ProjectPreview activeProject={activeProject} />
      <AnimatedSection id="projects">
        <div className="container">
          <motion.div
            ref={ref}
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 24,
              marginBottom: 48,
            }}
          >
            <div>
              <motion.p className="section-label" variants={fadeInUp}>Portfolio</motion.p>
              <motion.h2 className="section-title" variants={fadeInUp}>
                Featured <span className="gradient-text">Projects</span>
              </motion.h2>
              <motion.p className="section-subtitle" variants={fadeInUp}>Real-world applications built with modern technologies.</motion.p>
            </div>

            <motion.div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} variants={fadeInUp}>
              {filters.map((f) => (
                <motion.button
                  key={f}
                  onClick={() => setFilter(f)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className="magnetic"
                  style={{
                    padding: '8px 18px',
                    borderRadius: 100,
                    border: '1px solid',
                    borderColor: filter === f ? 'var(--cyan)' : 'var(--border)',
                    background: filter === f ? 'rgba(0,212,255,0.12)' : 'transparent',
                    color: filter === f ? 'var(--cyan)' : 'var(--muted)',
                    fontSize: '0.8125rem',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-body)',
                    transition: 'all 0.25s ease',
                    boxShadow: filter === f ? '0 0 12px rgba(0,212,255,0.2)' : 'none',
                  }}
                >
                  {f}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          <div className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltProjectCard
                    className="project-card magnetic"
                    onHoverEnter={() => setActiveProject(p)}
                    onHoverLeave={() => setActiveProject(null)}
                  >
                    <div className="project-thumb" style={{ background: p.bg }}>
                      {p.image ? (
                        <img src={p.image} alt={p.name} className="project-image" />
                      ) : (
                        <motion.span
                          style={{ fontSize: '4rem', display: 'inline-block' }}
                          animate={{ y: [0, -8, 0], rotate: [0, 3, -3, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          {p.icon}
                        </motion.span>
                      )}

                      <div className="project-overlay">
                        {p.link && (
                          <motion.button
                            className="btn-primary"
                            style={{ padding: '10px 18px', fontSize: '0.8125rem', pointerEvents: 'auto' }}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.94 }}
                            onClick={() => window.open(p.link, '_blank', 'noopener,noreferrer')}
                          >
                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6m0 0v6m0-6L10 14" />
                            </svg>
                            Live
                          </motion.button>
                        )}
                        {p.github && (
                          <motion.button
                            className="btn-secondary"
                            style={{ padding: '10px 18px', fontSize: '0.8125rem', pointerEvents: 'auto' }}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.94 }}
                            onClick={() => window.open(p.github, '_blank', 'noopener,noreferrer')}
                          >
                            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                            </svg>
                            Code
                          </motion.button>
                        )}
                      </div>
                    </div>

                    <div className="project-body">
                      <div className="project-tags">
                        {p.tags.map((t) => (
                          <motion.span
                            key={t}
                            className="project-tag"
                            whileHover={{ scale: 1.08, backgroundColor: 'rgba(0,212,255,0.15)' }}
                          >
                            {t}
                          </motion.span>
                        ))}
                      </div>
                      <div className="project-name">{p.name}</div>
                      <div className="project-desc">{p.desc}</div>
                    </div>
                  </TiltProjectCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
};

export default Projects;
