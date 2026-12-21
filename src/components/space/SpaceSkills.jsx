import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { PurpleBrushUnderline } from "./MagneticButton";

const TECH_STACK = [
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    desc: "Component-driven UIs with smooth state & motion.",
    usedIn: "NG SIMS Dashboard, OrderCraft Storefronts, and this Space Portfolio.",
  },
  {
    name: "Next.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    invertOnDark: true,
    desc: "App Router, Server Actions, SEO & multi-tenant routing.",
    usedIn: "NG SIMS (multi-tenant subdomain routing + SSR), NG SIMS Marketing Site & OrderCraft.",
  },
  {
    name: "TypeScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    desc: "Type-safe full-stack contracts & zero-surprise refactors.",
    usedIn: "NG SIMS finance ledger, Paystack webhooks, Clio AI routes & OrderCraft.",
  },
  {
    name: "Python",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    desc: "Quantitative modeling, NLP search, computer vision & security scripts.",
    usedIn: "Bookie's Nightmare (Dixon-Coles modeling), Sonar (TF-IDF CLI), Oculus & recon tools.",
  },
  {
    name: "Django",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",
    greenTint: true,
    desc: "Batteries-included Python backends & rapid admin APIs.",
    usedIn: "Internal SaaS prototypes, data pipelines, and PresencePilot audit tooling.",
  },
  {
    name: "Tailwind CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    desc: "Rapid, responsive design systems with crisp polish.",
    usedIn: "NG SIMS Marketing Site, OrderCraft mobile storefront & PresencePilot.",
  },
  {
    name: "PostgreSQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    desc: "Strict Row-Level Security (RLS), triggers & financial RPCs.",
    usedIn: "NG SIMS multi-tenant school ledger & OrderCraft vendor database (Supabase).",
  },
  {
    name: "Git",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    desc: "Clean branch workflows, CI/CD deploys & version history.",
    usedIn: "All EnigmaGrid repositories deployed continuously to Vercel & GitHub.",
  },
  {
    name: "Linux",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
    desc: "VPS ops, SSH, reverse proxies & offensive security labs.",
    usedIn: "Self-hosted reverse proxies, pentest lab setups, and terminal automation.",
  },
  {
    name: "VS Code",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
    desc: "Daily command center for shipping fast & debugging.",
    usedIn: "Primary IDE across every frontend, backend, and AI workflow.",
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
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: "rgba(255, 255, 255, 0.05)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <img
                        src={tech.logo}
                        alt={`${tech.name} logo`}
                        width={30}
                        height={30}
                        loading="lazy"
                        style={{
                          width: 30,
                          height: 30,
                          objectFit: "contain",
                          filter: tech.invertOnDark
                            ? "invert(1) brightness(1.1)"
                            : tech.greenTint
                              ? "brightness(0) saturate(100%) invert(68%) sepia(56%) saturate(480%) hue-rotate(102deg) brightness(96%) contrast(94%)"
                              : "none",
                        }}
                      />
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
