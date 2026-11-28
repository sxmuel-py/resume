import React, { useState, useEffect } from "react";
import "./index.css";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CinematicCanvas from "./components/CinematicCanvas";
import Preloader from "./components/Preloader";
import { Sparkles, Terminal, Shield, ArrowUpRight } from "lucide-react";

function useActiveSection() {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const observers = [];
    const sections = ["hero", "about", "skills", "projects", "experience", "contact"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);
  return active;
}

const NAV_LINKS = [
  { href: "#about", label: "About", id: "about" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#contact", label: "Contact", id: "contact" },
];

function Nav({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 500,
        display: "flex",
        justifyContent: "center",
        padding: scrolled ? "16px 24px" : "28px 24px",
        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        pointerEvents: "none",
      }}>
        <nav style={{
          pointerEvents: "auto",
          width: "100%",
          maxWidth: "1100px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 22px",
          borderRadius: "999px",
          background: scrolled ? "rgba(7, 10, 19, 0.78)" : "rgba(11, 15, 26, 0.5)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.09)",
          boxShadow: scrolled ? "0 10px 30px -5px rgba(0,0,0,0.7), 0 0 20px -5px rgba(56, 189, 248, 0.15)" : "none",
          transition: "all 0.35s ease",
        }}>
          {/* Logo / Brand */}
          <a href="#hero" style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            color: "#ffffff",
          }}>
            <div style={{
              width: "28px",
              height: "28px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 16px rgba(56, 189, 248, 0.5)",
            }}>
              <span style={{ fontSize: "12px", fontWeight: "800", color: "#030408" }}>S</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{
                fontFamily: "var(--font-display)",
                fontSize: "14px",
                fontWeight: "700",
                letterSpacing: "-0.01em",
                lineHeight: "1.2",
              }}>
                SAMUEL OLATIDOYE
              </span>
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9.5px",
                color: "var(--accent)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}>
                Creative Dev · Sec
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <ul className="desktop-nav-links" style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}>
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "13px",
                      fontWeight: isActive ? "600" : "400",
                      color: isActive ? "#38bdf8" : "rgba(248, 250, 252, 0.7)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                      position: "relative",
                      padding: "6px 0",
                    }}
                  >
                    {link.label}
                    {isActive && (
                      <span style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "2px",
                        background: "linear-gradient(90deg, #38bdf8, #818cf8)",
                        borderRadius: "999px",
                        boxShadow: "0 0 8px #38bdf8",
                      }} />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTA on Nav */}
          <div className="desktop-nav-cta" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <a
              href="https://www.ngsims.com.ng"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "7px 14px",
                borderRadius: "999px",
                background: "rgba(56, 189, 248, 0.12)",
                border: "1px solid rgba(56, 189, 248, 0.3)",
                color: "#38bdf8",
                fontSize: "12px",
                fontWeight: "600",
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
            >
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399", boxShadow: "0 0 6px #34d399" }} />
              NG SIMS Live
              <ArrowUpRight size={13} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              color: "#ffffff",
              fontSize: "22px",
              cursor: "pointer",
              padding: "4px",
            }}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <div style={{
        position: "fixed",
        inset: 0,
        background: "rgba(3, 4, 8, 0.96)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        zIndex: 499,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "28px",
        transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        transform: mobileMenuOpen ? "translateY(0)" : "translateY(-100%)",
        pointerEvents: mobileMenuOpen ? "auto" : "none",
      }}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "26px",
              fontWeight: "600",
              color: activeSection === link.id ? "#38bdf8" : "#ffffff",
              textDecoration: "none",
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="https://www.ngsims.com.ng"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileMenuOpen(false)}
          style={{
            marginTop: "16px",
            padding: "12px 24px",
            borderRadius: "999px",
            background: "linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)",
            color: "#030408",
            fontWeight: "700",
            textDecoration: "none",
          }}
        >
          Explore NG SIMS →
        </a>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .desktop-nav-links, .desktop-nav-cta { display: none !important; }
          .mobile-toggle-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const activeSection = useActiveSection();

  useEffect(() => {
    if (loading) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("v");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".r");
    elements.forEach((el) => io.observe(el));

    return () => elements.forEach((el) => io.unobserve(el));
  }, [loading]);

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="app-container" style={{ position: "relative", minHeight: "100vh", background: "transparent" }}>
      {/* 3D WebGL Three.js Ambient Scene */}
      <CinematicCanvas />

      {/* Floating Glass Navigation */}
      <Nav activeSection={activeSection} />

      {/* Main Content Sections */}
      <main style={{ position: "relative", zIndex: 10 }}>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>

      {/* Futuristic Obsidian Footer */}
      <footer style={{
        position: "relative",
        zIndex: 10,
        padding: "60px 8vw",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "24px",
        fontSize: "12px",
        color: "var(--text-muted)",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "rgba(4, 6, 12, 0.85)",
        backdropFilter: "blur(16px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px #34d399" }} />
          <span>© 2026 ENIGMA LABS · SAMUEL OLATIDOYE</span>
        </div>

        <div style={{ display: "flex", gap: "28px" }}>
          <a
            href="https://www.linkedin.com/in/samuel-olatidoye-880279300/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--text-muted)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseOver={(e) => e.target.style.color = "#38bdf8"}
            onMouseOut={(e) => e.target.style.color = "var(--text-muted)"}
          >
            LINKEDIN ↗
          </a>
          <a
            href="https://github.com/sxmuel-py"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--text-muted)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseOver={(e) => e.target.style.color = "#38bdf8"}
            onMouseOut={(e) => e.target.style.color = "var(--text-muted)"}
          >
            GITHUB ↗
          </a>
          <a
            href="https://www.ngsims.com.ng"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#38bdf8", textDecoration: "none" }}
          >
            NG SIMS ↗
          </a>
        </div>

        <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.05em" }}>
          SYSTEMS ARCHITECT // CYBERSECURITY SPECIALIST
        </span>
      </footer>
    </div>
  );
}

export default App;
