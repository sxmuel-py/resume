import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { StarfieldCanvas, CursorGlow } from "./components/space/StarfieldCanvas";
import SpacePreloader from "./components/space/SpacePreloader";
import SpaceNavbar from "./components/space/SpaceNavbar";
import SpaceHero from "./components/space/SpaceHero";
import SpaceAbout from "./components/space/SpaceAbout";
import SpaceSkills from "./components/space/SpaceSkills";
import SpaceProjects from "./components/space/SpaceProjects";
import SpaceContact from "./components/space/SpaceContact";
import AmbientMusicPlayer from "./components/space/AmbientMusicPlayer";

const SECTIONS = ["home", "about", "skills", "projects", "contact"];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (loading) return;

    const handleScroll = () => {
      const mid = window.innerHeight * 0.35;
      let current = SECTIONS[0];
      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= mid) {
            current = SECTIONS[i];
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <div style={{ position: "relative", minHeight: "100vh", background: "#060613" }}>
      {loading && <SpacePreloader onComplete={() => setLoading(false)} />}

      {/* Space Starfield + Desktop Purple Cursor Glow */}
      <StarfieldCanvas />
      <CursorGlow />

      {/* Floating Glass Navbar */}
      <SpaceNavbar activeSection={activeSection} />

      {/* Main Space Portfolio Flow */}
      <main style={{ position: "relative", zIndex: 10 }}>
        <SpaceHero />
        <div className="space-divider" />
        <SpaceAbout />
        <div className="space-divider" />
        <SpaceSkills />
        <div className="space-divider" />
        <SpaceProjects />
        <div className="space-divider" />
        <SpaceContact />
      </main>

      {/* Space Footer */}
      <footer
        style={{
          position: "relative",
          zIndex: 10,
          borderTop: "1px solid rgba(139, 92, 246, 0.16)",
          padding: "28px 0 34px",
        }}
      >
        <div
          className="space-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            fontSize: 13,
            color: "var(--text-muted)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 15,
                color: "#ffffff",
              }}
            >
              S
            </span>
            <span>
              © 2026 Samuel Olatidoye · Built with 💜 and lots of caffeine.
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>
              Code • Create • Innovate
            </span>
            <a
              href="#home"
              aria-label="Scroll back to top"
              className="social-icon-btn"
              style={{ width: 34, height: 34, borderRadius: 999 }}
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </footer>

      {/* Optional Zero-Copyright Calm Space Ambient Music Toggle */}
      <AmbientMusicPlayer />
    </div>
  );
}
