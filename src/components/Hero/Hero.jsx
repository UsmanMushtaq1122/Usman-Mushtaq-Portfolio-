import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { useTypewriter } from "../../hooks/useTypewriter";
import MagneticButton from "../ui/MagneticButton";

const SplitText = ({ text, className, style, delay = 0 }) => (
  <span
    className={className}
    style={{ ...style, display: "inline-block", overflow: "hidden" }}
  >
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        style={{
          display: "inline-block",
          transformOrigin: "bottom",
          opacity: 0,
          y: 40,
          rotateX: -40,
        }}
        initial={{ opacity: 0, y: 40, rotateX: -40 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{
          duration: 0.5,
          delay: delay + i * 0.03,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

const Hero = ({ data, scrollToSection, isVisible }) => {
  const containerRef = useRef(null);
  const typed = useTypewriter([
    "Backend Developer",
    "Node.js Engineer",
    "API Architect",
    "AI Automation Builder",
    "Open Source Contributor",
  ]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!isVisible || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-badge",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.2
      )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          1.2
        )
        .fromTo(
          ".hero-action-btn",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          1.4
        )
        .fromTo(
          ".hero-social-link",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
          1.6
        )
        .fromTo(
          ".scroll-indicator-container",
          { opacity: 0 },
          { opacity: 1, duration: 1 },
          2.0
        );

      gsap.to(".hero-content-wrapper", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-orb-1", {
        x: 30,
        y: -20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-orb-2", {
        x: -20,
        y: 30,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isVisible]);

  return (
    <section
      id="home"
      className="section"
      ref={containerRef}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 72,
        background: "transparent",
      }}
    >
      <div className="hero-video-bg" aria-hidden="true">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/portfoliobackground.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-overlay" />
      </div>

      <div className="grid-bg" />
      <div
        className="orb hero-orb-1"
        style={{
          width: 600,
          height: 600,
          background: "rgba(0,212,255,0.07)",
          top: "10%",
          left: "60%",
        }}
      />
      <div
        className="orb hero-orb-2"
        style={{
          width: 500,
          height: 500,
          background: "rgba(124,58,237,0.08)",
          top: "50%",
          left: "10%",
        }}
      />

      <motion.div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,212,255,0.06), transparent 70%)",
          left: mousePos.x - 200,
          top: mousePos.y - 200,
          pointerEvents: "none",
          zIndex: 0,
          transition: "left 0.3s ease, top 0.3s ease",
        }}
      />

      <div
        className="container hero-content-wrapper"
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: 860,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <motion.div
            className="badge hero-badge hero-badge-animated"
            style={{
              marginBottom: 28,
              opacity: 0,
              transform: "translateY(20px)",
            }}
            initial={{ opacity: 0, y: 20 }}
          >
            <span className="dot" />
            Available for work
          </motion.div>

          <h1
            className="hero-title"
            style={{ perspective: 600, marginBottom: 24 }}
          >
            <SplitText
              text="Hi, I'm "
              style={{ color: "var(--text)" }}
              delay={0.5}
            />
            <SplitText
              text={data.name}
              className="gradient-text"
              style={{ display: "inline-block" }}
              delay={0.7}
            />
          </h1>

          <p
            className="hero-sub"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              marginBottom: 32,
            }}
          >
            <span style={{ color: "var(--text)", fontWeight: 400 }}>
              {typed}
            </span>
            <span
              className="type-cursor"
              style={{ color: "var(--cyan)", marginLeft: 2 }}
            >
              |
            </span>
            <br />
            Crafting{" "}
            <span style={{ fontWeight: 500, color: "var(--text)" }}>
              scalable
            </span>{" "}
            &amp;{" "}
            <span style={{ fontWeight: 500, color: "var(--text)" }}>
              intelligent
            </span>{" "}
            backend systems.
          </p>

          <div className="hero-actions">
            <motion.div
              className="hero-action-btn"
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              <MagneticButton
                className="btn-primary"
                onClick={() => scrollToSection("projects")}
                style={{
                  padding: "14px 28px",
                  borderRadius: "100px",
                  background:
                    "linear-gradient(90deg, var(--violet), var(--cyan))",
                  border: "none",
                  color: "white",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                  fontWeight: 500,
                  gap: 8,
                }}
              >
                View My Work
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </MagneticButton>
            </motion.div>
            <motion.div
              className="hero-action-btn"
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              <MagneticButton
                className="btn-secondary"
                onClick={() => scrollToSection("contact")}
                style={{
                  padding: "13px 28px",
                  borderRadius: "100px",
                  background: "transparent",
                  border: "1px solid var(--border2)",
                  color: "var(--text)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                  fontWeight: 400,
                  gap: 8,
                }}
              >
                Get In Touch
              </MagneticButton>
            </motion.div>
            <motion.div
              className="hero-action-btn"
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              <MagneticButton
                className="btn-secondary"
                onClick={() => {
                  const a = document.createElement("a");
                  a.href = "/Usman_Mushtaq_CV.pdf";
                  a.download = "Usman_Mushtaq_CV.pdf";
                  a.click();
                }}
                style={{
                  padding: "13px 28px",
                  borderRadius: "100px",
                  background: "transparent",
                  border: "1px solid var(--border2)",
                  color: "var(--text)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                  fontWeight: 400,
                  gap: 8,
                }}
              >
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  style={{ marginRight: 6 }}
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download CV
              </MagneticButton>
            </motion.div>
          </div>

          <div className="hero-socials">
            {Object.entries(data.contact.socials).map(([key, href]) => (
              <motion.a
                key={key}
                className="social-link hero-social-link magnetic"
                style={{ opacity: 0, transform: "translateY(20px)" }}
                href={href}
                target="_blank"
                rel="noreferrer"
                whileHover={{
                  y: -5,
                  scale: 1.18,
                  borderColor: "var(--cyan)",
                  color: "var(--cyan)",
                  boxShadow: "0 8px 20px rgba(0,212,255,0.25)",
                }}
                whileTap={{ scale: 0.9 }}
              >
                <span style={{ textTransform: "capitalize" }}>{key}</span>
              </motion.a>
            ))}
          </div>

          <div
            className="scroll-indicator-container"
            style={{ marginTop: 64, opacity: 0 }}
          >
            <motion.div
              className="scroll-indicator"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <span style={{ fontSize: "0.7rem", letterSpacing: "0.15em" }}>
                SCROLL
              </span>
              <div className="scroll-arrow">
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
