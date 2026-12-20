import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, ArrowRight, Menu, X } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const NAV_LINKS = [
  { id: "home", label: "Home", hasIcon: true },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function SpaceNavbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? "12px 0" : "20px 0",
        transition: "padding 0.3s ease, background 0.3s ease",
        background: scrolled ? "rgba(6, 6, 19, 0.65)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
      }}
    >
      <div
        className="space-container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* Brand S Monogram */}
        <a
          href="#home"
          aria-label="Samuel Olatidoye Home"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 20px rgba(124, 58, 237, 0.45)",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 20,
              color: "#ffffff",
              letterSpacing: "-0.04em",
            }}
          >
            S
          </div>
        </a>

        {/* Center Floating Glass Nav Pill (Desktop) */}
        <nav
          className="desktop-nav-pill"
          aria-label="Primary Navigation"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: "5px 6px",
            borderRadius: 999,
            background: "rgba(18, 17, 38, 0.8)",
            border: "1px solid rgba(139, 92, 246, 0.22)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35)",
          }}
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                style={{
                  position: "relative",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 16px",
                  borderRadius: 999,
                  fontSize: 13.5,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "#ffffff" : "#a1a1c2",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                  zIndex: 1,
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 999,
                      background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
                      boxShadow: "0 4px 16px rgba(124, 58, 237, 0.5)",
                      zIndex: -1,
                    }}
                  />
                )}
                {item.hasIcon && <Home size={14} />}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Menu Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <MagneticButton
            as="a"
            href="#contact"
            className="btn-space-primary desktop-cta"
            style={{ padding: "10px 18px", fontSize: 13.5 }}
          >
            <span>Let's Talk</span>
            <ArrowRight size={15} />
          </MagneticButton>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((v) => !v)}
            style={{
              display: "none",
              width: 40,
              height: 40,
              borderRadius: 11,
              background: "rgba(18, 17, 38, 0.85)",
              border: "1px solid rgba(139, 92, 246, 0.28)",
              color: "#ffffff",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            style={{
              margin: "12px 18px 0",
              padding: 16,
              borderRadius: 20,
              background: "rgba(13, 12, 30, 0.96)",
              border: "1px solid rgba(139, 92, 246, 0.28)",
              backdropFilter: "blur(20px)",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    padding: "11px 14px",
                    borderRadius: 12,
                    fontSize: 15,
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? "#ffffff" : "#cbd5e1",
                    background: isActive ? "rgba(124, 58, 237, 0.25)" : "transparent",
                    textDecoration: "none",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="btn-space-primary"
              style={{ marginTop: 8, width: "100%" }}
            >
              <span>Let's Talk</span>
              <ArrowRight size={15} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 820px) {
          .desktop-nav-pill, .desktop-cta { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
