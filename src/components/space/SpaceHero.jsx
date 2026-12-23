import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { MagneticButton, PurpleBrushUnderline } from "./MagneticButton";

const ROLES = [
  "Developer.",
  "Problem Solver.",
  "Tech Enthusiast.",
  "SaaS Founder.",
];

export default function SpaceHero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Typing loop
  useEffect(() => {
    const current = ROLES[roleIdx];
    const speed = deleting ? 42 : 78;

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, displayed.length + 1);
        setDisplayed(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1350);
        }
      } else {
        const next = current.slice(0, Math.max(0, displayed.length - 1));
        setDisplayed(next);
        if (next.length === 0) {
          setDeleting(false);
          setRoleIdx((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  // Subtle mouse parallax for hero astronaut (desktop only)
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 20;
      const ny = (e.clientY / window.innerHeight - 0.5) * 16;
      setParallax({ x: nx, y: ny });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "94vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: 112,
        paddingBottom: 42,
        zIndex: 10,
      }}
    >
      <div className="space-container">
        <div className="hero-grid">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Hey, I'm Samuel Pill */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "7px 15px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.045)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                fontSize: 13.5,
                fontWeight: 500,
                color: "#e2e8f0",
                marginBottom: 24,
              }}
            >
              <span role="img" aria-label="wave">
                👋
              </span>
              <span>Hey, I'm Samuel</span>
              <span
                className="animate-pulse-dot"
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#22c55e",
                  boxShadow: "0 0 10px rgba(34, 197, 94, 0.8)",
                }}
              />
            </div>

            {/* Headline */}
            <h1
              className="display-heading"
              style={{
                fontSize: "clamp(2.65rem, 5.4vw, 4.45rem)",
                marginBottom: 22,
              }}
            >
              I build cool
              <br />
              things on the{" "}
              <span className="purple-accent-word">
                web.
                <PurpleBrushUnderline />
              </span>
            </h1>

            {/* Typing Subheadline */}
            <div
              style={{
                marginBottom: 14,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div
                style={{
                  fontSize: "clamp(1.1rem, 1.9vw, 1.3rem)",
                  fontWeight: 600,
                  color: "#e2e8f0",
                  minHeight: 30,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span style={{ color: "#c4b5fd" }}>{displayed}</span>
                <span
                  className="animate-blink"
                  style={{
                    display: "inline-block",
                    width: 2.5,
                    height: "1.1em",
                    background: "#a78bfa",
                    borderRadius: 2,
                  }}
                />
              </div>
              <div style={{ color: "#8e8eb2", fontWeight: 500, fontSize: 13.5 }}>
                Founder @ EnigmaGrid Technologies
              </div>
            </div>

            {/* Bio Summary */}
            <p
              style={{
                fontSize: 16,
                color: "var(--text-secondary)",
                maxWidth: 490,
                margin: "0 0 30px",
                lineHeight: 1.7,
              }}
            >
              I create modern web applications, explore cutting-edge AI &amp;
              cybersecurity, and turn bold ideas into real, production-grade
              software.
            </p>

            {/* Primary CTAs */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 14,
                marginBottom: 28,
              }}
            >
              <MagneticButton
                as="a"
                href="#projects"
                className="btn-space-primary"
              >
                <span>View My Work</span>
                <ArrowRight size={16} />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#about"
                className="btn-space-ghost"
              >
                <span>About Me</span>
                <ArrowDown size={15} />
              </MagneticButton>
            </div>

            {/* Social Links */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <a
                href="https://github.com/sxmuel-py"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/samuel-olatidoye-880279300/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="X"
                title="X"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="mailto:hello@samuelolatidoye.space"
                className="social-icon-btn"
                aria-label="Email Samuel"
                title="hello@samuelolatidoye.space"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right Astronaut Scene Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* Soft Purple Halo Behind Astronaut */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "82%",
                height: "78%",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(109, 40, 217, 0.1) 52%, transparent 74%)",
                filter: "blur(26px)",
                transform: `translate3d(${parallax.x * -0.6}px, ${parallax.y * -0.6}px, 0)`,
                transition: "transform 0.18s ease-out",
                pointerEvents: "none",
              }}
            />

            {/* Floating + Parallax Astronaut Image */}
            <div
              className="animate-float-slow"
              style={{
                position: "relative",
                width: "100%",
                maxWidth: 540,
              }}
            >
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.5}px, ${parallax.y * 0.5}px, 0)`,
                  transition: "transform 0.18s ease-out",
                }}
              >
                <img
                  src="/assets/hero-astronaut.png"
                  alt="Samuel astronaut coding on moon with laptop and rocket"
                  className="space-blend-hero"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    borderRadius: 24,
                    userSelect: "none",
                    pointerEvents: "none",
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll to explore cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            marginTop: 36,
            fontSize: 12.5,
            color: "var(--text-muted)",
            textDecoration: "none",
          }}
        >
          <span
            style={{
              width: 18,
              height: 28,
              borderRadius: 999,
              border: "1.5px solid rgba(161, 161, 194, 0.4)",
              display: "inline-flex",
              justifyContent: "center",
              paddingTop: 5,
            }}
          >
            <motion.span
              animate={{ y: [0, 7, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              style={{
                width: 3,
                height: 6,
                borderRadius: 999,
                background: "#a78bfa",
              }}
            />
          </span>
          <span>Scroll to explore</span>
        </motion.a>
      </div>
    </section>
  );
}
