import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import AnimatedSection from '../ui/AnimatedSection';
import { staggerContainer, fadeInUp, fadeInLeft } from '../ui/variants';

const SkillBar = ({ name, level, color, index = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div ref={ref} style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: '0.9375rem', fontWeight: 400, color: 'var(--text)' }}>{name}</span>
        <motion.span
          style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--muted)' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.4 }}
        >
          {level}%
        </motion.span>
      </div>
      <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden', position: 'relative' }}>
        <motion.div
          style={{
            height: '100%',
            borderRadius: 3,
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 14px ${color}80`,
            position: 'relative',
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.25 + index * 0.05 }}
        >
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              width: '40%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
              borderRadius: 3,
            }}
            initial={{ left: '-40%' }}
            animate={isInView ? { left: '120%' } : { left: '-40%' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 1.3 + index * 0.05 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

const Skills = ({ data }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <AnimatedSection id="skills">
      <div className="container">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <motion.p className="section-label" variants={fadeInUp} style={{ justifyContent: 'center' }}>Skills</motion.p>
          <motion.h2 className="section-title" variants={fadeInUp}>
            My <span className="gradient-text">Tech Stack</span>
          </motion.h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {data.skills.map((category, catIdx) => (
            <motion.div
              key={category.title}
              variants={fadeInUp}
              custom={catIdx}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: '28px 28px 20px',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
              whileHover={{
                borderColor: `${category.dot}50`,
                boxShadow: `0 24px 48px rgba(0,0,0,0.3), 0 0 0 1px ${category.dot}25`,
                y: -6,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -40,
                  right: -40,
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${category.dot}18, transparent 70%)`,
                  pointerEvents: 'none',
                }}
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
                <motion.span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: category.dot,
                    boxShadow: `0 0 10px ${category.dot}`,
                    flexShrink: 0,
                    display: 'inline-block',
                  }}
                  animate={{
                    boxShadow: [
                      `0 0 8px ${category.dot}80`,
                      `0 0 20px ${category.dot}, 0 0 40px ${category.dot}60`,
                      `0 0 8px ${category.dot}80`,
                    ],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: catIdx * 0.4,
                  }}
                />
                <motion.span
                  style={{ fontFamily: 'var(--font-display)', fontSize: '1.0625rem', fontWeight: 700, letterSpacing: '-0.01em' }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: 0.2 + catIdx * 0.1 }}
                >
                  {category.title}
                </motion.span>
              </div>

              {category.items.map((skill, skillIdx) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} color={category.dot} index={skillIdx} />
              ))}
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ marginTop: 48 }}
        >
          <motion.p
            variants={fadeInUp}
            style={{ fontSize: '0.8125rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20, textAlign: 'center' }}
          >
            Technologies I work with
          </motion.p>
          <div className="skill-bento">
            {['JavaScript', 'TypeScript', 'Node.js', 'Express', 'React', 'Next.js', 'MongoDB', 'PostgreSQL', 'Docker', 'AWS', 'Git', 'REST APIs'].map((tech, i) => (
              <motion.div
                key={tech}
                className="skill-bento-item"
                variants={fadeInLeft}
                custom={i}
                whileHover={{ y: -2, borderColor: 'var(--cyan)', background: 'rgba(0,212,255,0.06)' }}
              >
                <span className="skill-dot" style={{ background: `hsl(${i * 30}, 70%, 60%)` }} />
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default Skills;
