import React, { useState, useEffect } from "react";
import "./index.css";
import Hero from "./components/Hero";
import InteractiveJourney from "./components/InteractiveJourney";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import CinematicCanvas from "./components/CinematicCanvas";
import Preloader from "./components/Preloader";
import { ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { href: "#journey", label: "Journey" },
  { href: "#about", label: "Philosophy" },
  { href: "#skills", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

function AppleNavigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 500,
      display: "flex",
      justifyContent: "center",
      padding: scrolled ? "14px 20px" : "24px 20px",
      transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      pointerEvents: "none",
    }}>
      <nav className="apple-glass-pill" style={{
        pointerEvents: "auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px 20px",
        width: "100%",
        maxWidth: "960px",
        gap: "24px",
      }}>
        {/* Brand */}
        <a href="#hero" style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          textDecoration: "none",
          color: "#ffffff",
        }}>
          <div style={{
            width: "24px",
            height: "24px",
            borderRadius: "6px",
            background: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <span style={{ fontSize: "11px", fontWeight: "800", color: "#000000" }}>S</span>
          </div>
          <span style={{
            fontSize: "13.5px",
            fontWeight: "600",
            letterSpacing: "-0.01em",
          }}>
            Samuel Olatidoye
          </span>
        </a>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }} className="nav-links-wrap">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                fontSize: "13px",
                color: "var(--text-secondary)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseOver={(e) => e.target.style.color = "#ffffff"}
              onMouseOut={(e) => e.target.style.color = "var(--text-secondary)"}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Action */}
        <a
          href="https://www.ngsims.com.ng"
          target="_blank"
          rel="noopener noreferrer"
          className="apple-badge"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            textDecoration: "none",
            color: "#ffffff",
            borderColor: "rgba(255, 255, 255, 0.16)",
          }}
        >
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#30d158" }} />
          <span>NG SIMS</span>
          <ArrowUpRight size={12} style={{ opacity: 0.6 }} />
        </a>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .nav-links-wrap { display: none !important; }
        }
      `}</style>
    </header>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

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
    <div style={{ position: "relative", minHeight: "100vh", background: "#000000" }}>
      {/* Apple VisionOS Spatial Horizon Mesh */}
      <CinematicCanvas />

      {/* Floating Glass Navigation */}
      <AppleNavigation />

      {/* Main Flow */}
      <main style={{ position: "relative", zIndex: 10 }}>
        <Hero />
        <InteractiveJourney />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>

      {/* Minimal Apple Footer */}
      <footer style={{
        position: "relative",
        zIndex: 10,
        padding: "48px 24px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        fontSize: "12px",
        color: "var(--text-tertiary)",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        maxWidth: "1100px",
        margin: "0 auto",
      }}>
        <div>
          © 2026 Samuel Olatidoye · Designed with Apple HIG precision
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          <a href="https://www.linkedin.com/in/samuel-olatidoye-880279300/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
            LinkedIn
          </a>
          <a href="https://github.com/sxmuel-py" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
            GitHub
          </a>
          <a href="https://www.ngsims.com.ng" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
            NG SIMS
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
