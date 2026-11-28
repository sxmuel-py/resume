import React from 'react';
import { ArrowUpRight, Github, ExternalLink, ShieldCheck, Database, Layers, Sparkles } from 'lucide-react';

const Projects = () => {
  const flagship = {
    tag: "Flagship Startup · Live in Production",
    title: "NG SIMS — School Information Management System",
    subtitle: "Enterprise Multi-Tenant EdTech Platform for Nigerian Primary & Secondary Institutions",
    desc: "A mission-critical school operating system engineered for Nigerian institutional realities. Features subdomain-per-school multi-tenancy, immutable Postgres trigger isolation across 29 tables, offline-first IndexedDB score/attendance synchronization, dynamic WAEC and Primary Mastery grading engines, and automated Paystack settlement.",
    metrics: [
      { label: "Target Capacity", val: "100–500+ Schools" },
      { label: "Financing Backed", val: "Lotus & Sterling Banks" },
      { label: "Architecture", val: "Next.js 16 + Supabase" },
      { label: "Tenant Isolation", val: "PGlite RLS Verified" }
    ],
    tech: ["Next.js 16 (App Router)", "TypeScript", "Supabase", "PostgreSQL RLS", "IndexedDB", "Paystack", "Turbopack"],
    liveLink: "https://www.ngsims.com.ng",
    appLink: "https://app.ngsims.com.ng",
    demoLink: "https://dapowillis.ngsims.com.ng"
  };

  const otherProjects = [
    {
      tag: "Python · CLI · NLP",
      title: "Sonar",
      desc: "A privacy-centric command-line tool for natural language codebase search. Built with TF-IDF vectorization and custom ranking algorithms for instant, offline local code exploration without external dependencies.",
      tech: ["Python", "TF-IDF Vectorization", "NLP", "CLI Tools"],
      github: "https://github.com/sxmuel-py/sonar"
    },
    {
      tag: "Python · Computer Vision",
      title: "Oculus",
      desc: "An offline computer vision utility for automated content moderation. Utilizes local skin-tone heuristics, color space segmentation, and Haar Cascade detection for secure, local-first media analysis.",
      tech: ["Python", "OpenCV", "Haar Cascade", "Computer Vision"],
      github: "https://github.com/sxmuel-py/oculus"
    },
    {
      tag: "Cybersecurity · Pentesting",
      title: "Offensive Security & Recon Toolkit",
      desc: "A specialized suite of automated penetration testing and reconnaissance scripts designed for identity protection audits, network mapping, active enumeration, and vulnerability verification.",
      tech: ["Python", "Bash", "Network Security", "OSINT", "Automation"],
      github: "https://github.com/sxmuel-py/my-pentest-scripts"
    },
    {
      tag: "Full-Stack · Enterprise",
      title: "Enterprise Helpdesk & Operations Portal",
      desc: "A centralized operational helpdesk tailored for educational and institutional teams, featuring SLA resolution tracking, asset allocation, and role-based staff ticketing.",
      tech: ["React", "TypeScript", "Node.js", "REST APIs", "M365"],
      github: "https://github.com/sxmuel-py"
    }
  ];

  return (
    <section id="projects" style={{ padding: "120px 8vw", maxWidth: "1400px", margin: "0 auto" }}>
      {/* Section Header */}
      <div style={{ marginBottom: "64px" }}>
        <div className="stag r">Featured Work</div>
        <h2 className="sh r">
          Architecting solutions across<br />
          <em>high-scale systems & security.</em>
        </h2>
        <p className="r" style={{
          fontSize: "17.5px",
          color: "var(--text-muted)",
          maxWidth: "720px",
          lineHeight: "1.65",
        }}>
          Every project reflects a security-first engineering mindset: clean abstractions, zero unnecessary bloat, and resilience against real-world failures.
        </p>
      </div>

      {/* 1. Flagship Showcase Card: NG SIMS */}
      <div className="r" style={{
        background: "var(--bg-card)",
        borderRadius: "28px",
        border: "1px solid var(--border-strong)",
        padding: "clamp(32px, 5vw, 64px)",
        boxShadow: "var(--shadow-md)",
        position: "relative",
        overflow: "hidden",
        marginBottom: "48px",
      }}>
        {/* Subtle accent glow */}
        <div style={{
          position: "absolute",
          top: "-120px",
          right: "-120px",
          width: "360px",
          height: "360px",
          borderRadius: "50%",
          background: "radial-gradient(circle, var(--glow) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 14px",
            borderRadius: "9999px",
            background: "var(--accent-light)",
            color: "var(--accent)",
            fontSize: "12.5px",
            fontWeight: "600",
            marginBottom: "20px",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.04em",
          }}>
            <Sparkles size={14} /> {flagship.tag}
          </div>

          <h3 style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: "800",
            color: "var(--text)",
            letterSpacing: "-0.03em",
            marginBottom: "8px",
            lineHeight: "1.15",
          }}>
            {flagship.title}
          </h3>

          <div style={{
            fontSize: "17px",
            fontWeight: "600",
            color: "var(--accent)",
            marginBottom: "20px",
          }}>
            {flagship.subtitle}
          </div>

          <p style={{
            fontSize: "16.5px",
            lineHeight: "1.7",
            color: "var(--text-muted)",
            maxWidth: "940px",
            marginBottom: "36px",
          }}>
            {flagship.desc}
          </p>

          {/* Metric Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "20px",
            padding: "24px",
            borderRadius: "16px",
            background: "var(--bg-subtle)",
            border: "1px solid var(--border)",
            marginBottom: "36px",
          }}>
            {flagship.metrics.map((m, mi) => (
              <div key={mi}>
                <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {m.label}
                </div>
                <div style={{ fontSize: "17px", fontWeight: "700", color: "var(--text)", marginTop: "4px" }}>
                  {m.val}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack Tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "40px" }}>
            {flagship.tech.map((t, ti) => (
              <span key={ti} className="pill" style={{ fontSize: "12px" }}>
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
            <a href={flagship.liveLink} target="_blank" rel="noopener noreferrer" className="btn-a btn-accent">
              Official Site <ExternalLink size={16} />
            </a>
            <a href={flagship.demoLink} target="_blank" rel="noopener noreferrer" className="btn-a btn-ghost">
              Explore Live School Portal <ArrowUpRight size={16} />
            </a>
            <a href={flagship.appLink} target="_blank" rel="noopener noreferrer" className="btn-a btn-fill">
              App Core <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* 2. Secondary Projects Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
        gap: "32px",
      }}>
        {otherProjects.map((pj, i) => (
          <div key={i} className="card-hover-effect r" style={{
            padding: "36px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}>
            <div>
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                fontWeight: "600",
                color: "var(--accent)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "12px",
              }}>
                {pj.tag}
              </div>

              <h4 style={{
                fontSize: "24px",
                fontWeight: "700",
                color: "var(--text)",
                letterSpacing: "-0.02em",
                marginBottom: "14px",
              }}>
                {pj.title}
              </h4>

              <p style={{
                fontSize: "15px",
                lineHeight: "1.65",
                color: "var(--text-muted)",
                marginBottom: "24px",
              }}>
                {pj.desc}
              </p>
            </div>

            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "24px" }}>
                {pj.tech.map((t, ti) => (
                  <span key={ti} style={{
                    fontSize: "11.5px",
                    fontWeight: "500",
                    padding: "3px 8px",
                    background: "var(--bg-subtle)",
                    color: "var(--text-muted)",
                    borderRadius: "6px",
                    border: "1px solid var(--border)",
                  }}>
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={pj.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "13.5px",
                  fontWeight: "600",
                  color: "var(--accent)",
                  textDecoration: "none",
                }}
              >
                <Github size={15} /> View on GitHub <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
