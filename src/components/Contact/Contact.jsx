import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../ui/AnimatedSection';
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from '../ui/variants';

const FormField = ({ label, children, delay = 0 }) => (
  <motion.div
    className="form-group"
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
  >
    <label className="form-label">{label}</label>
    {children}
  </motion.div>
);

const RippleButton = ({ children, onClick, disabled, style }) => {
  const [ripples, setRipples] = useState([]);
  const ref = useRef(null);

  const handleClick = (e) => {
    if (disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((r) => [...r, { x, y, id }]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 800);
    onClick?.(e);
  };

  return (
    <motion.button
      ref={ref}
      className="btn-primary"
      style={{ width: '100%', justifyContent: 'center', position: 'relative', overflow: 'hidden', ...style }}
      disabled={disabled}
      onClick={handleClick}
      whileHover={{ scale: 1.02, boxShadow: '0 16px 40px rgba(0,212,255,0.4)' }}
      whileTap={{ scale: 0.97 }}
    >
      {ripples.map(({ x, y, id }) => (
        <span
          key={id}
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.4)',
            transform: 'translate(-50%, -50%) scale(0)',
            animation: 'ripple-out 0.7s ease-out forwards',
            pointerEvents: 'none',
          }}
        />
      ))}
      {children}
    </motion.button>
  );
};

const Contact = ({ data }) => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1600));
    setSending(false);
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 4500);
  };

  const infoItems = [
    {
      icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
      label: 'Email', value: data.contact.email,
    },
    {
      icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11 19.79 19.79 0 01.22 2.38 2 2 0 012.2 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
      label: 'Phone', value: data.contact.phone,
    },
    {
      icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
      label: 'Location', value: data.contact.location,
    },
  ];

  return (
    <AnimatedSection id="contact">
      <div className="container">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
          <motion.p className="section-label" variants={fadeInUp} style={{ justifyContent: 'center' }}>Contact</motion.p>
          <motion.h2 className="section-title" variants={fadeInUp}>
            Let's Work <span className="gradient-text">Together</span>
          </motion.h2>
          <motion.p className="section-subtitle" variants={fadeInUp} style={{ margin: '0 auto' }}>
            Have a project in mind? I'd love to hear about it. Let's build something great.
          </motion.p>
        </motion.div>

        <div className="contact-grid">
          <motion.div variants={fadeInLeft}>
            <div className="contact-info-items">
              {infoItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="contact-info-item"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ borderColor: 'rgba(0,212,255,0.25)', x: 6, boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}
                >
                  <motion.div
                    className="contact-info-icon"
                    style={{ color: 'var(--cyan)' }}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {item.icon}
                  </motion.div>
                  <div>
                    <div className="contact-info-label">{item.label}</div>
                    <div className="contact-info-value">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div style={{ marginTop: 32 }}>
              <p style={{ fontSize: '0.8125rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
                Find me on
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                {['GitHub', 'LinkedIn'].map((name, i) => {
                  const link = name === 'GitHub'
                    ? data.contact.socials.github
                    : data.contact.socials.linkedin;
                  return (
                    <motion.a
                      key={name}
                      className="social-link"
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      title={name}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1, type: 'spring', stiffness: 350 }}
                      whileHover={{ y: -5, scale: 1.18, boxShadow: '0 8px 20px rgba(0,212,255,0.25)', borderColor: 'var(--cyan)', color: 'var(--cyan)' }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {name === 'GitHub' && <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>}
                      {name === 'LinkedIn' && <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>}
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <motion.div
              style={{
                marginTop: 32,
                padding: '20px 24px',
                background: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(124,58,237,0.08))',
                border: '1px solid rgba(0,212,255,0.15)',
                borderRadius: 16,
              }}
              whileHover={{ borderColor: 'rgba(0,212,255,0.3)', scale: 1.02 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 8px var(--green)', display: 'inline-block', animation: 'pulse-ring 1.5s ease-out infinite' }} />
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Available for freelance</span>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                Open to new opportunities. Typical response time within 24 hours.
              </p>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeInRight}>
            <div className="contact-glass-card">
              {[
                { field: 'name',    label: 'Full Name',      type: 'text',  placeholder: 'John Doe' },
                { field: 'email',   label: 'Email Address',  type: 'email', placeholder: 'john@example.com' },
                { field: 'subject', label: 'Subject',        type: 'text',  placeholder: 'Project Inquiry' },
              ].map(({ field, label, type, placeholder }, i) => (
                <FormField key={field} label={label} delay={0.1 + i * 0.08}>
                  <motion.input
                    className="form-control"
                    type={type}
                    placeholder={placeholder}
                    value={form[field]}
                    onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                    whileFocus={{
                      scale: 1.01,
                      boxShadow: '0 0 0 3px rgba(0,212,255,0.15), 0 4px 16px rgba(0,212,255,0.08)',
                    }}
                    transition={{ duration: 0.2 }}
                  />
                </FormField>
              ))}

              <FormField label="Message" delay={0.34}>
                <motion.textarea
                  className="form-control"
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  whileFocus={{
                    scale: 1.01,
                    boxShadow: '0 0 0 3px rgba(0,212,255,0.15), 0 4px 16px rgba(0,212,255,0.08)',
                  }}
                  transition={{ duration: 0.2 }}
                />
              </FormField>

              <RippleButton
                onClick={handleSubmit}
                disabled={sending}
                style={{ opacity: sending ? 0.75 : 1 }}
              >
                {sending ? (
                  <motion.span
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ animation: 'spin-slow 1s linear infinite' }}>
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                    </svg>
                    Sending…
                  </motion.span>
                ) : (
                  <>
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    Send Message
                  </>
                )}
              </RippleButton>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 350, damping: 22 }}
          >
            <motion.span
              style={{ color: 'var(--green)', fontSize: '1.25rem' }}
              initial={{ rotate: -20, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, delay: 0.1 }}
            >
              ✓
            </motion.span>
            Message sent! I'll get back to you soon.
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  );
};

export default Contact;
