import React, { useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { portfolioData } from "./data/portfolio";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

import Preloader from "./components/ui/Preloader";
import CustomCursor from "./components/ui/CustomCursor";
import ParticleBackground from "./components/ui/ParticleBackground";
import ScrollProgress from "./components/ui/ScrollProgress";
import NoiseTexture from "./components/ui/NoiseTexture";

import { useSmoothScroll } from "./hooks/useSmoothScroll";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

function App() {
  const [loading, setLoading] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useSmoothScroll();

  const handlePreloaderDone = React.useCallback(() => {
    setLoading(false);
    setTimeout(() => {
      setContentVisible(true);
    }, 100);
  }, []);

  useEffect(() => {
    if (!contentVisible) return;

    const sections = portfolioData.navItems
      .map((n) => document.getElementById(n.toLowerCase()))
      .filter(Boolean);

    const observerOption = { threshold: 0.25, rootMargin: "0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOption);

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [contentVisible]);

  const scrollToSection = (id) => {
    if (document.getElementById(id)) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: `#${id}`, offsetY: 0 },
        ease: "power3.inOut",
      });
    }
  };

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff" }}>
      {loading && <Preloader onComplete={handlePreloaderDone} />}
      {!loading && <CustomCursor />}
      {!loading && <ScrollProgress />}
      {!loading && <NoiseTexture />}

      <div
        style={{
          opacity: contentVisible ? 1 : 0,
          transition: "opacity 1s ease",
          visibility: contentVisible ? "visible" : "hidden",
          position: "relative",
        }}
      >
        <ParticleBackground />

        <Navbar
          activeSection={activeSection}
          scrollToSection={scrollToSection}
        />

        <main>
          <Hero
            data={portfolioData}
            scrollToSection={scrollToSection}
            isVisible={contentVisible}
          />
          <About data={portfolioData} />
          <Skills data={portfolioData} />
          <Projects data={portfolioData} />
          <Experience data={portfolioData} />
          <Contact data={portfolioData} />
        </main>

        <Footer data={portfolioData} />
      </div>
    </div>
  );
}

export default App;
