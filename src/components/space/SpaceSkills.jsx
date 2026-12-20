import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { PurpleBrushUnderline } from "./MagneticButton";

const TECH_STACK = [
  {
    name: "React",
    color: "#61DAFB",
    desc: "Component-driven UIs with smooth state & motion.",
    usedIn: "NG SIMS Dashboard, OrderCraft Storefronts, and this Space Portfolio.",
    glyph: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    color: "#FFFFFF",
    desc: "App Router, Server Actions, SEO & multi-tenant routing.",
    usedIn: "NG SIMS (multi-tenant subdomain routing + SSR), NG SIMS Marketing Site & OrderCraft.",
    glyph: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#11111D" stroke="#E2E8F0" strokeWidth="1.5" />
        <path d="M8.5 16V8L16.8 18.2M15.5 8V12.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    desc: "Type-safe full-stack contracts & zero-surprise refactors.",
    usedIn: "NG SIMS finance ledger, Paystack webhooks, Clio AI routes & OrderCraft.",
    glyph: (
      <div style={{ width: 30, height: 30, borderRadius: 7, background: "#3178C6", display: "flex", alignItems: "flex-end", justifyContent: "flex-end", padding: "3px 4px", fontWeight: 800, fontSize: 13, color: "#fff", fontFamily: "var(--font-display)" }}>
        TS
      </div>
    ),
  },
  {
    name: "Python",
    color: "#FACC15",
    desc: "Automation, NLP search, computer vision & security scripts.",
    usedIn: "Sonar (TF-IDF codebase search CLI), Oculus (OpenCV moderation), & recon scripts.",
    glyph: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path d="M12 3C8.5 3 8.8 4.6 8.8 4.6V7H12.2V7.8H7C7 7.8 4.5 7.5 4.5 11.2C4.5 14.9 6.7 14.8 6.7 14.8H8V12.8C8 12.8 7.9 10.6 10.2 10.6H13.8C13.8 10.6 15.8 10.6 15.8 8.6V5.3C15.8 5.3 16.1 3 12 3Z" fill="#3B82F6" />
        <path d="M12 21C15.5 21 15.2 19.4 15.2 19.4V17H11.8V16.2H17C17 16.2 19.5 16.5 19.5 12.8C19.5 9.1 17.3 9.2 17.3 9.2H16V11.2C16 11.2 16.1 13.4 13.8 13.4H10.2C10.2 13.4 8.2 13.4 8.2 15.4V18.7C8.2 18.7 7.9 21 12 21Z" fill="#FACC15" />
      </svg>
    ),
  },
  {
    name: "Django",
    color: "#34D399",
    desc: "Batteries-included Python backends & rapid admin APIs.",
    usedIn: "Internal SaaS prototypes, data pipelines, and PresencePilot audit tooling.",
    glyph: (
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "#34D399", letterSpacing: "-0.06em" }}>
        dj
      </div>
    ),
  },
  {
    name: "Tailwind CSS",
    color: "#38BDF8",
    desc: "Rapid, responsive design systems with crisp polish.",
    usedIn: "NG SIMS Marketing Site, OrderCraft mobile storefront & PresencePilot.",
    glyph: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path d="M12 6C9.3 6 7.7 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.3 12.4 9.9C13.4 10.9 14.5 12 17 12C19.7 12 21.3 10.7 22 8C21 9.3 19.8 9.8 18.5 9.5C17.7 9.3 17.2 8.7 16.6 8.1C15.6 7.1 14.5 6 12 6ZM7 12C4.3 12 2.7 13.3 2 16C3 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.3 7.4 15.9C8.4 16.9 9.5 18 12 18C14.7 18 16.3 16.7 17 14C16 15.3 14.8 15.8 13.5 15.5C12.7 15.3 12.2 14.7 11.6 14.1C10.6 13.1 9.5 12 7 12Z" fill="#38BDF8" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    color: "#60A5FA",
    desc: "Strict Row-Level Security (RLS), triggers & financial RPCs.",
    usedIn: "NG SIMS multi-tenant school ledger & OrderCraft vendor database (Supabase).",
    glyph: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" stroke="#60A5FA" strokeWidth="1.8" />
        <path d="M4.5 6.5V17.5C4.5 19.3 7.9 20.7 12 20.7C16.1 20.7 19.5 19.3 19.5 17.5V6.5" stroke="#60A5FA" strokeWidth="1.8" />
        <path d="M4.5 12C4.5 13.8 7.9 15.2 12 15.2C16.1 15.2 19.5 13.8 19.5 12" stroke="#60A5FA" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Git",
    color: "#F97316",
    desc: "Clean branch workflows, CI/CD deploys & version history.",
    usedIn: "All EnigmaGrid repositories deployed continuously to Vercel & GitHub.",
    glyph: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="12" width="11.3" height="11.3" rx="2" transform="rotate(-45 4 12)" fill="#F97316" />
        <circle cx="12" cy="9" r="1.5" fill="#060613" />
        <circle cx="12" cy="15" r="1.5" fill="#060613" />
        <circle cx="15" cy="12" r="1.5" fill="#060613" />
        <path d="M12 10.5V13.5M12 10.5L14 11.5" stroke="#060613" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    name: "Linux",
    color: "#FBBF24",
    desc: "VPS ops, SSH, reverse proxies & offensive security labs.",
    usedIn: "Self-hosted reverse proxies, pentest lab setups, and terminal automation.",
    glyph: (
      <span style={{ fontSize: 24, lineHeight: 1 }} role="img" aria-label="Linux">
        🐧
      </span>
    ),
  },
  {
    name: "VS Code",
    color: "#38BDF8",
    desc: "Daily command center for shipping fast & debugging.",
    usedIn: "Primary IDE across every frontend, backend, and AI workflow.",
    glyph: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M17.5 3.5L21 5.2V18.8L17.5 20.5L8.5 12L17.5 3.5Z" fill="#0284C7" />
        <path d="M17.5 3.5L6 14.2L3.5 12.8L17.5 3.5Z" fill="#38BDF8" />
        <path d="M17.5 20.5L6 9.8L3.5 11.2L17.5 20.5Z" fill="#38BDF8" />
      </svg>
    ),
  },
];

const TERMINAL_LINES = [
  "> Building cool things...",
  "> Learning something new...",
  "> Breaking things occasionally...",
  "> Fixing them. 🚀",
];

function InteractiveTerminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [cmdInput, setCmdInput] = useState("");
  const [customOutput, setCustomOutput] = useState(null);

  useEffect(() => {
    if (customOutput) return;
    if (lineIndex >= TERMINAL_LINES.length) {
      const reset = setTimeout(() => {
        setLineIndex(0);
        setCharIndex(0);
      }, 2800);
      return () => clearTimeout(reset);
    }

    const currentLine = TERMINAL_LINES[lineIndex];
    if (charIndex < currentLine.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 42);
      return () => clearTimeout(t);
    } else {
      const next = setTimeout(() => {
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, 520);
      return () => clearTimeout(next);
    }
  }, [lineIndex, charIndex, customOutput]);

  const handleRunCmd = (e) => {
    e.preventDefault();
    const q = cmdInput.trim().toLowerCase();
    if (!q) return;
    if (q === "clear") {
      setCustomOutput(null);
      setLineIndex(0);
      setCharIndex(0);
    } else if (q === "whoami") {
      setCustomOutput(["> samuel@enigmagrid", "> Founder, Full-Stack Dev & Security Builder"]);
    } else if (q === "stack") {
      setCustomOutput(["> Next.js · React · TypeScript · Python · PostgreSQL · Gemini AI"]);
    } else if (q === "projects") {
      setCustomOutput(["> 1. NG SIMS  2. OrderCraft  3. PresencePilot  4. DMC"]);
    } else {
      setCustomOutput([`> command '${q}' — try: whoami, stack, projects, clear`]);
    }
    setCmdInput("");
  };

  return (
    <motion.div
      whileHover={{ y: -4, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{
        borderRadius: 20,
        background: "linear-gradient(155deg, #100e24 0%, #090817 100%)",
        border: "1px solid rgba(139, 92, 246, 0.42)",
        boxShadow:
          "0 24px 55px rgba(0, 0, 0, 0.6), 0 0 40px rgba(124, 58, 237, 0.22)",
        overflow: "hidden",
        transform: "rotate(1.8deg)",
      }}
    >
      {/* Window Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(255,255,255,0.02)",
        }}
      >
        <div style={{ display: "flex", gap: 7 }}>
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
        </div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)" }}>
          samuel@space ~ zsh
        </span>
      </div>

      {/* Terminal Body */}
      <div
        style={{
          padding: "18px 18px 14px",
          fontFamily: "var(--font-mono)",
          fontSize: 13,
          lineHeight: 1.75,
          minHeight: 146,
          color: "#e2e8f0",
        }}
      >
        {customOutput ? (
          customOutput.map((line, i) => (
            <div key={i} style={{ color: i === 0 ? "#c4b5fd" : "#e2e8f0" }}>
              {line}
            </div>
          ))
        ) : (
          <>
            {TERMINAL_LINES.slice(0, lineIndex).map((line, i) => (
              <div key={i} style={{ color: i === 3 ? "#c4b5fd" : "#e2e8f0" }}>
                {line}
              </div>
            ))}
            {lineIndex < TERMINAL_LINES.length && (
              <div style={{ color: "#e2e8f0" }}>
                {TERMINAL_LINES[lineIndex].slice(0, charIndex)}
                <span className="animate-blink" style={{ color: "#a78bfa" }}>
                  _
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {/* Mini Interactive Prompt */}
      <form
        onSubmit={handleRunCmd}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 14px 12px",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#a78bfa" }}>$</span>
        <input
          type="text"
          value={cmdInput}
          onChange={(e) => setCmdInput(e.target.value)}
          placeholder="try: whoami, stack, projects"
          aria-label="Interactive terminal input"
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#f8fafc",
            fontFamily: "var(--font-mono)",
            fontSize: 12,
          }}
        />
      </form>
    </motion.div>
  );
}

export default function SpaceSkills() {
  const [selectedTech, setSelectedTech] = useState(null);

  return (
    <section id="skills" className="space-section">
      <div className="space-container">
        <div className="skills-grid-layout">
          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <div className="section-pill">
              <Sparkles size={13} />
              <span>My Skills</span>
            </div>

            <h2
              className="display-heading"
              style={{
                fontSize: "clamp(1.95rem, 3.2vw, 2.55rem)",
                marginBottom: 16,
              }}
            >
              Tools I use
              <br />
              to make ideas{" "}
              <span className="purple-accent-word">
                real.
                <PurpleBrushUnderline />
              </span>
            </h2>

            <p
              style={{
                fontSize: 14.5,
                color: "var(--text-secondary)",
                margin: "0 0 12px",
                lineHeight: 1.65,
              }}
            >
              From frontend to backend, and a bit of cybersecurity too. Click
              any card to see where I've used it.
            </p>

            {/* Decorative Curved Arrow */}
            <svg width="64" height="30" viewBox="0 0 64 30" fill="none" style={{ opacity: 0.65 }}>
              <path
                d="M4 22C22 24 40 20 56 8M56 8L46 7M56 8L53 18"
                stroke="#a78bfa"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* Center 10-Card Tech Grid */}
          <div>
            <div className="skills-cards-grid">
              {TECH_STACK.map((tech, idx) => {
                const isSelected = selectedTech?.name === tech.name;
                return (
                  <motion.button
                    key={tech.name}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.03 }}
                    whileHover={{ y: -6, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      setSelectedTech(isSelected ? null : tech)
                    }
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      padding: "18px 10px",
                      borderRadius: 16,
                      background: isSelected
                        ? "rgba(124, 58, 237, 0.24)"
                        : "rgba(18, 17, 38, 0.78)",
                      border: isSelected
                        ? "1px solid rgba(167, 139, 250, 0.7)"
                        : "1px solid rgba(139, 92, 246, 0.2)",
                      boxShadow: isSelected
                        ? "0 0 26px rgba(139, 92, 246, 0.35)"
                        : "0 10px 26px rgba(0, 0, 0, 0.35)",
                      color: "#f8fafc",
                      cursor: "pointer",
                      transition: "border-color 0.2s ease, background 0.2s ease",
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        background: "rgba(255, 255, 255, 0.04)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {tech.glyph}
                    </div>
                    <span
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: isSelected ? "#ffffff" : "#cbd5e1",
                        textAlign: "center",
                      }}
                    >
                      {tech.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Interactive "Where I Used It" Drawer */}
            <AnimatePresence>
              {selectedTech && (
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  transition={{ duration: 0.22 }}
                  style={{ overflow: "hidden", marginTop: 14 }}
                >
                  <div
                    style={{
                      padding: "14px 18px",
                      borderRadius: 14,
                      background: "rgba(124, 58, 237, 0.14)",
                      border: "1px solid rgba(167, 139, 250, 0.38)",
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: 14,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 13.5,
                          fontWeight: 700,
                          color: "#ffffff",
                          marginBottom: 4,
                        }}
                      >
                        {selectedTech.name} —{" "}
                        <span style={{ color: "#c4b5fd", fontWeight: 500 }}>
                          {selectedTech.desc}
                        </span>
                      </div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                        <strong style={{ color: "#e2e8f0" }}>Used in:</strong>{" "}
                        {selectedTech.usedIn}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTech(null)}
                      aria-label="Close skill detail"
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "#a1a1c2",
                        cursor: "pointer",
                        padding: 4,
                      }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Live Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <InteractiveTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
