import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import AnimatedSection from '../ui/AnimatedSection';
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from '../ui/variants';

const AnimatedTimeline = ({ children, accentColor = 'var(--cyan)' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div ref={ref} style={{ position: 'relative', paddingLeft: 28 }}>
      <motion.div
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        style={{
          position: 'absolute',
          left: 0,
          top: 8,
          bottom: 8,
          width: 2,
          background: `linear-gradient(180deg, ${accentColor}, var(--violet), transparent)`,
          transformOrigin: 'top',
          borderRadius: 1,
        }}
      />
      {children}
    </div>
  );
};

const TimelineItem = ({ date, role, company, desc, accentColor = 'var(--cyan)', index = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      className="timeline-item"
      style={{ paddingBottom: 40 }}
    >
      <motion.div
        className="timeline-dot"
        style={{ background: accentColor, boxShadow: `0 0 12px ${accentColor}` }}
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.2 + index * 0.1, type: 'spring', stiffness: 400, damping: 15 }}
      />

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ delay: 0.25 + index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="timeline-date" style={{ color: accentColor }}>{date}</div>
        <div className="timeline-role">{role}</div>
        <div className="timeline-company">{company}</div>
        <div className="timeline-desc">{desc}</div>
      </motion.div>
    </motion.div>
  );
};

const Experience = ({ data }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <AnimatedSection id="experience">
      <div className="container">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <motion.p className="section-label" variants={fadeInUp} style={{ justifyContent: 'center' }}>Career Path</motion.p>
          <motion.h2 className="section-title" variants={fadeInUp}>
            My <span className="gradient-text">Journey</span>
          </motion.h2>
          <motion.p className="section-subtitle" variants={fadeInUp} style={{ margin: '0 auto' }}>
            Years of hands-on experience across startups and growing tech companies.
          </motion.p>
        </motion.div>

        <div className="experience-layout">
          <motion.div variants={fadeInLeft}>
            <motion.h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8125rem',
                fontWeight: 700,
                marginBottom: 28,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Work Experience
            </motion.h3>
            <AnimatedTimeline accentColor="var(--cyan)">
              {data.experience.map((e, i) => (
                <TimelineItem key={i} {...e} accentColor="var(--cyan)" index={i} />
              ))}
            </AnimatedTimeline>
          </motion.div>

          <motion.div variants={fadeInRight}>
            <motion.h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8125rem',
                fontWeight: 700,
                marginBottom: 28,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Education & Certifications
            </motion.h3>
            <AnimatedTimeline accentColor="var(--violet)">
              {data.education.map((e, i) => (
                <TimelineItem key={i} {...e} accentColor="var(--violet)" index={i} />
              ))}
            </AnimatedTimeline>

            <motion.div
              style={{
                marginTop: 40,
                padding: 24,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 16,
              }}
              variants={fadeInUp}
            >
              <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: 16 }}>
                Core Technologies
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'React', 'REST APIs', 'AI/OpenAI', 'Docker'].map((t, i) => (
                  <motion.span
                    key={t}
                    className="skill-pill"
                    style={{ fontSize: '0.8125rem' }}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
                    transition={{ delay: i * 0.06, type: 'spring', stiffness: 300 }}
                    whileHover={{ scale: 1.1, borderColor: 'var(--cyan)', color: 'var(--cyan)' }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Experience;
