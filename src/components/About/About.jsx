import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import AnimatedSection from "../ui/AnimatedSection";
import SpotlightCard from "../ui/SpotlightCard";
import { staggerContainer, fadeInUp, scaleIn } from "../ui/variants";

const AnimatedCounter = ({ value }) => {
  const valStr = String(value || "");
  const num = parseInt(valStr.replace(/[^0-9.-]/g, ""), 10) || 0;
  const suffix = valStr.replace(/[0-9.]/g, "");

  const ref = useRef(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v) + suffix);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (inView) {
      const ctrl = animate(count, num, {
        duration: 1.8,
        ease: [0.22, 1, 0.36, 1],
      });
      return ctrl.stop;
    }
  }, [inView, count, num]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const TiltCard = ({ children, className, variants }) => {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: cy * -14, y: cx * 14 });
  };

  return (
    <SpotlightCard className={className}>
      <motion.div
        ref={ref}
        variants={variants}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setTilt({ x: 0, y: 0 });
        }}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          scale: isHovered ? 1.03 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        style={{ perspective: 800, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </SpotlightCard>
  );
};

const About = ({ data }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  // Fallback to hardcoded data if prop is missing
  const content = {
    description: data?.description || [
      "I'm a backend developer specializing in Node.js, with a passion for building scalable and efficient server-side applications. With over 6 months of experience, I focus on creating robust APIs, managing databases, and delivering seamless functionality for modern web applications. I also incorporate AI automation using OpenClaw to streamline workflows, optimize performance, and build smarter, more intelligent systems.",
      "My approach blends creative problem-solving with technical expertise. I believe in writing clean, maintainable code and staying at the forefront of modern web technologies. When I'm not coding, you'll find me exploring new frameworks, contributing to open-source projects, or mentoring aspiring developers.",
    ],
    skills: [
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "React",
      "REST APIs",
      "AI Automation",
      "Docker",
    ],
    stats: data?.stats || [
      {
        num: "6+",
        label: "Months Experience",
        icon: (
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2l.5-.5a5.4 5.4 0 005.4-.4l6.1-6.1c1.1-1.1 1.6-3.1 1.2-5.4-.4-1.9-1.5-3-3.4-3.4-2.3-.4-4.3.1-5.4 1.2l-6.1 6.1a5.4 5.4 0 00-.4 5.4l-.5.5z" />
            <path d="M12 12l-3.5-3.5M16 16l3.5 3.5" />
          </svg>
        ),
      },
      {
        num: "5+",
        label: "Projects Completed",
        icon: (
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        ),
      },
      {
        num: "2+",
        label: "Happy Clients",
        icon: (
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 00-3-3.87" />
            <path d="M16 3.13a4 4 0 010 7.75" />
          </svg>
        ),
      },
    ],
    designFeatures: data?.designFeatures || [
      {
        title: "User Research",
        desc: "Understanding user needs through data-driven insights and behavioral analysis",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        icon: (
          <svg
            width="32"
            height="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
        ),
      },
      {
        title: "Wireframing",
        desc: "Creating intuitive layouts and user flows for seamless experiences",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        icon: (
          <svg
            width="32"
            height="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 9h18M9 21V9" />
          </svg>
        ),
      },
      {
        title: "Prototyping",
        desc: "Building interactive prototypes to validate design concepts quickly",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        icon: (
          <svg
            width="32"
            height="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        ),
      },
    ],
  };

  return (
    <AnimatedSection id="about">
      <div className="container">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          style={{ maxWidth: 880, margin: "0 auto" }}
        >
          <motion.p
            variants={fadeInUp}
            style={{
              color: "var(--violet)",
              fontWeight: 700,
              fontSize: "0.8125rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              textAlign: "center",
              marginBottom: 16,
            }}
          >
            About Me
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="section-title"
            style={{
              textAlign: "center",
              marginBottom: 48,
              letterSpacing: "-0.01em",
            }}
          >
            Passionate About Creating{" "}
            <span className="gradient-text">Digital Excellence</span>
          </motion.h2>

          <div
            style={{
              color: "var(--text)",
              opacity: 0.9,
              fontSize: "1.0625rem",
              lineHeight: 1.8,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            {content.description.map((text, i) => (
              <motion.p key={i} variants={fadeInUp}>
                {text}
              </motion.p>
            ))}
          </div>

          <motion.div className="about-pills" variants={staggerContainer}>
            {content.skills.map((skill, i) => (
              <motion.div
                key={skill}
                className="about-pill"
                variants={fadeInUp}
                custom={i}
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="about-stats-grid" variants={staggerContainer}>
            {content.stats.map(({ num, label, icon }) => (
              <TiltCard
                key={label}
                className="about-stat-card"
                variants={fadeInUp}
              >
                <div className="about-stat-icon">{icon}</div>
                <div className="about-stat-num">
                  <AnimatedCounter value={num} />
                </div>
                <div className="about-stat-label">{label}</div>
              </TiltCard>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            style={{ marginTop: 64, textAlign: "center" }}
          >
            <motion.p
              variants={fadeInUp}
              style={{
                color: "var(--violet)",
                fontWeight: 700,
                fontSize: "0.8125rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 32,
              }}
            >
              UI/UX Design
            </motion.p>
            <motion.h3
              variants={fadeInUp}
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                marginBottom: 48,
                letterSpacing: "-0.02em",
                background:
                  "linear-gradient(135deg, var(--text) 0%, var(--violet) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Crafting Beautiful Interfaces
            </motion.h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 24,
                maxWidth: 800,
                margin: "0 auto",
              }}
            >
              {content.designFeatures.map((item, i) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  custom={i}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <motion.div
                    whileHover={{ rotateY: 8, rotateX: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{
                      background: "var(--card-bg)",
                      border: "1px solid var(--border)",
                      borderRadius: 20,
                      padding: "32px 24px",
                      textAlign: "left",
                      position: "relative",
                      overflow: "hidden",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 4,
                        background: item.gradient,
                      }}
                    />
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        background: item.gradient,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 20,
                        color: "#fff",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                      }}
                    >
                      {item.icon}
                    </div>
                    <h4
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        marginBottom: 8,
                        color: "var(--text)",
                      }}
                    >
                      {item.title}
                    </h4>
                    <p
                      style={{
                        fontSize: "0.9375rem",
                        lineHeight: 1.6,
                        color: "var(--text)",
                        opacity: 0.7,
                      }}
                    >
                      {item.desc}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default About;
