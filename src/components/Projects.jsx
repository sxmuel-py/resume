import React, { useState } from 'react';
import { ArrowUpRight, Github, ExternalLink, ShieldCheck, Database, Layers, Sparkles, Terminal, Cpu, Lock } from 'lucide-react';

const Projects = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const flagship = {
    tag: "FLAGSHIP PRODUCT · LIVE PRODUCTION",
    title: "NG SIMS",
    subtitle: "Enterprise Multi-Tenant School Information Management System",
    desc: "A mission-critical school operating system engineered for institutional realities in emerging markets. Features dynamic subdomain isolation, offline-first IndexedDB score/attendance synchronization with conflict-free background resolution, automated Paystack payment disbursement, and banking-grade security backed by Lotus & Sterling Bank financing.",
    metrics: [
      { label: "Target Capacity", val: "100–500+ Schools" },
      { label: "Financing Partner", val: "Lotus & Sterling Bank" },
      { label: "Architecture", val: "Next.js 16 + Supabase" },
      { label: "Security & Isolation", val: "PG RLS & Immutable Triggers" }
    ],
    tech: ["Next.js 16 (App Router)", "TypeScript", "Supabase", "PostgreSQL RLS", "IndexedDB", "Paystack", "Turbopack"],
    liveLink: "https://www.ngsims.com.ng",
    appLink: "https://app.ngsims.com.ng",
    demoLink: "https://dapowillis.ngsims.com.ng"
  };

  const secondaryProjects = [
    {
      id: "sonar",
      tag: "CLI · NLP · SEARCH",
      title: "Sonar",
      desc: "A privacy-centric command-line tool for natural language codebase discovery. Uses custom TF-IDF vectorization and scoring algorithms to allow offline, zero-network code search across massive repositories without telemetry.",
      tech: ["Python", "TF-IDF Vectorization", "NLP", "CLI"],
      github: "https://github.com/sxmuel-py/sonar",
      icon: Terminal,
      accent: "#38bdf8",
      colSpan: "col-span-12 md:col-span-6",
    },
    {
      id: "oculus",
      tag: "COMPUTER VISION · HEURISTICS",
      title: "Oculus",
      desc: "An offline, local-first computer vision utility designed for automated media moderation and content inspection. Implements Haar Cascades and custom color space segmentation to run entirely locally without cloud vision APIs.",
      tech: ["Python", "OpenCV", "Haar Cascades", "Computer Vision"],
      github: "https://github.com/sxmuel-py/oculus",
      icon: Cpu,
      accent: "#818cf8",
      colSpan: "col-span-12 md:col-span-6",
    },
    {
      id: "pentest",
      tag: "CYBERSECURITY · RECON MATRIX",
      title: "Offensive Security & Recon Toolkit",
      desc: "A hardened suite of penetration testing, automated recon, and boundary verification scripts. Built for multi-tenant isolation testing, identity integrity verification, and network attack-surface enumeration.",
      tech: ["Python", "Bash", "OSINT", "Network Security", "RLS Auditing"],
      github: "https://github.com/sxmuel-py/my-pentest-scripts",
      icon: Lock,
      accent: "#a855f7",
      colSpan: "col-span-12 md:col-span-6",
    },
    {
      id: "ops-portal",
      tag: "ENTERPRISE SYSTEMS · SLA",
      title: "Enterprise Operations & Asset Portal",
      desc: "A full-scale internal enterprise service desk and asset tracker designed for educational institutions. Provides role-based ticketing, hardware lifecycle tracking, and SLA escalation workflows.",
      tech: ["React", "TypeScript", "Node.js", "REST APIs", "M365"],
      github: "https://github.com/sxmuel-py",
      icon: Layers,
      accent: "#34d399",
      colSpan: "col-span-12 md:col-span-6",
    }
  ];

  return (
    <section id="projects" style={{
      padding: "140px 8vw",
      maxWidth: "1400px",
      margin: "0 auto",
      position: "relative",
    }}>
      {/* Section Header */}
      <div style={{ marginBottom: "70px" }}>
        <div className="stag r">Engineered Deployments</div>
        <h2 className="sh r">
          Selected works in<br />
          <em>high-scale architecture &amp; security.</em>
        </h2>
        <p className="r" style={{
          fontSize: "18px",
          color: "rgba(226, 232, 240, 0.75)",
          maxWidth: "760px",
          lineHeight: "1.65",
        }}>
          Every platform built adheres to strict architectural principles: immutable multi-tenant isolation, resilience against offline conditions, and zero security compromises.
        </p>
      </div>

      {/* 1. Flagship Bento Hero Card: NG SIMS */}
      <div
        className="r spotlight-card"
        onMouseMove={handleMouseMove}
        style={{
          padding: "clamp(32px, 5vw, 64px)",
          marginBottom: "36px",
          border: "1px solid rgba(56, 189, 248, 0.25)",
          background: "linear-gradient(145deg, rgba(14, 19, 36, 0.85) 0%, rgba(8, 11, 20, 0.95) 100%)",
          boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 40px -10px rgba(56, 189, 248, 0.2)",
        }}
      >
        {/* Glow spotlight follower */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: "none",
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.12), transparent 80%)`,
        }} />

        <div style={{ position: "relative", zIndex: 2 }}>
          {/* Top Tag & Status */}
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "14px",
            marginBottom: "28px",
          }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "rgba(56, 189, 248, 0.15)",
              border: "1px solid rgba(56, 189, 248, 0.35)",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: "600",
              color: "#38bdf8",
              letterSpacing: "0.08em",
            }}>
              <Sparkles size={13} />
              {flagship.tag}
            </div>

            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "#34d399",
            }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#34d399", boxShadow: "0 0 10px #34d399" }} />
              PILOTING WITH NIGERIAN INSTITUTIONS
            </div>
          </div>

          {/* Title & Subtitle */}
          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 4.5vw, 56px)",
            fontWeight: "800",
            letterSpacing: "-0.03em",
            color: "#ffffff",
            marginBottom: "12px",
            lineHeight: "1.1",
          }}>
            {flagship.title}
          </h3>
          <p style={{
            fontSize: "18px",
            fontWeight: "500",
            color: "#38bdf8",
            marginBottom: "20px",
          }}>
            {flagship.subtitle}
          </p>

          <p style={{
            fontSize: "16px",
            color: "rgba(226, 232, 240, 0.8)",
            lineHeight: "1.75",
            maxWidth: "940px",
            marginBottom: "40px",
          }}>
            {flagship.desc}
          </p>

          {/* Key Architectural Metrics Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "18px",
            marginBottom: "40px",
          }}>
            {flagship.metrics.map((m, i) => (
              <div key={i} style={{
                padding: "18px 22px",
                borderRadius: "16px",
                background: "rgba(10, 14, 26, 0.6)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}>
                <div style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: "var(--text-dim)",
                  letterSpacing: "0.05em",
                  marginBottom: "6px",
                }}>
                  {m.label}
                </div>
                <div style={{
                  fontSize: "16px",
                  fontWeight: "700",
                  color: "#f8fafc",
                  fontFamily: "var(--font-display)",
                }}>
                  {m.val}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Badges & Action Links */}
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "24px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {flagship.tech.map((t) => (
                <span key={t} style={{
                  padding: "5px 12px",
                  borderRadius: "8px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  fontSize: "12px",
                  color: "#cbd5e1",
                  fontFamily: "var(--font-mono)",
                }}>
                  {t}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
              <a
                href={flagship.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Landing Page</span>
                <ExternalLink size={15} />
              </a>
              <a
                href={flagship.appLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>Live Portal (app.ngsims)</span>
                <ExternalLink size={15} />
              </a>
              <a
                href={flagship.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>Demo Tenant</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Secondary Bento Grid Projects */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        gap: "28px",
      }}>
        {secondaryProjects.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.id}
              className="r glass-panel"
              style={{
                padding: "36px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                {/* Header Icon + Tag */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                }}>
                  <div style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: `rgba(${p.accent === '#38bdf8' ? '56, 189, 248' : p.accent === '#818cf8' ? '129, 140, 248' : p.accent === '#a855f7' ? '168, 85, 247' : '52, 211, 153'}, 0.15)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `1px solid ${p.accent}40`,
                  }}>
                    <Icon size={22} color={p.accent} />
                  </div>

                  <span style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: "600",
                    color: p.accent,
                    letterSpacing: "0.08em",
                  }}>
                    {p.tag}
                  </span>
                </div>

                {/* Title & Desc */}
                <h4 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#ffffff",
                  marginBottom: "12px",
                  letterSpacing: "-0.02em",
                }}>
                  {p.title}
                </h4>

                <p style={{
                  fontSize: "14.5px",
                  color: "rgba(226, 232, 240, 0.72)",
                  lineHeight: "1.65",
                  marginBottom: "28px",
                }}>
                  {p.desc}
                </p>
              </div>

              {/* Footer Tech + Github link */}
              <div>
                <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                  marginBottom: "24px",
                }}>
                  {p.tech.map((t) => (
                    <span key={t} style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "11.5px",
                      color: "#94a3b8",
                      fontFamily: "var(--font-mono)",
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#f8fafc",
                    fontSize: "13px",
                    fontWeight: "600",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                  }}
                  onMouseOver={(e) => e.currentTarget.style.color = p.accent}
                  onMouseOut={(e) => e.currentTarget.style.color = "#f8fafc"}
                >
                  <Github size={16} />
                  <span>View Source Repository</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
