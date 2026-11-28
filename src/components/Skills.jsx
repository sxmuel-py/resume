import React from 'react';
import { Shield, Layout, Server, Database, Lock, Terminal, Wrench, Cpu, Radio, Network } from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      icon: <Shield size={22} color="#38bdf8" />,
      accent: "#38bdf8",
      title: "Security & Penetration Testing",
      tag: "VULN_ASSESS // RLS",
      pills: [
        "Vulnerability Assessment",
        "Penetration Testing",
        "Row-Level Security (RLS)",
        "Zero-Trust RBAC",
        "Session Tampering Defense",
        "Burp Suite & OWASP Top 10",
        "Threat Modeling",
        "Network Enumeration"
      ]
    },
    {
      icon: <Layout size={22} color="#818cf8" />,
      accent: "#818cf8",
      title: "Modern Full-Stack & 3D Web",
      tag: "NEXT16 // THREE.JS",
      pills: [
        "Next.js 16 (App Router)",
        "Three.js & WebGL",
        "React 19 & React 18",
        "TypeScript",
        "Server Actions",
        "IndexedDB Sync Queues",
        "Tailwind CSS & Glassmorphism",
        "REST & RPC APIs"
      ]
    },
    {
      icon: <Database size={22} color="#34d399" />,
      accent: "#34d399",
      title: "Databases & High-Scale Systems",
      tag: "MULTI_TENANT // SQL",
      pills: [
        "PostgreSQL (Multi-Tenant)",
        "Supabase Realtime",
        "PGlite Embedded DB",
        "MS SQL Server",
        "Schema Migrations",
        "Connection Pooling",
        "Immutable Audit Logs",
        "Transaction Locks"
      ]
    },
    {
      icon: <Server size={22} color="#a855f7" />,
      accent: "#a855f7",
      title: "Infrastructure & DevOps",
      tag: "LINUX // ITIL",
      pills: [
        "Linux Server Administration",
        "Active Directory & M365",
        "Cloudflare Edge Workers",
        "Docker Containerization",
        "Git & CI/CD Pipelines",
        "Campus Network Security",
        "Enterprise ITIL Standards",
        "Paystack Automated Webhooks"
      ]
    },
  ];

  return (
    <section id="skills" style={{
      padding: "130px 8vw",
      maxWidth: "1400px",
      margin: "0 auto",
      position: "relative",
    }}>
      {/* Header */}
      <div style={{ marginBottom: "64px" }}>
        <div className="stag r">Technical Matrix</div>
        <h2 className="sh r">
          Capabilities engineered for<br />
          <em>production robustness &amp; zero downtime.</em>
        </h2>
        <p className="r" style={{
          fontSize: "17.5px",
          color: "rgba(226, 232, 240, 0.72)",
          maxWidth: "720px",
          lineHeight: "1.65",
        }}>
          A battle-tested stack spanning low-level security auditing, resilient cloud architectures, and modern high-fidelity interactive user interfaces.
        </p>
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
        gap: "28px",
      }}>
        {categories.map((c, i) => (
          <div
            key={i}
            className="r glass-panel"
            style={{
              padding: "36px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              {/* Category Header */}
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}>
                <div style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "12px",
                  background: `${c.accent}18`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `1px solid ${c.accent}35`,
                }}>
                  {c.icon}
                </div>

                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10.5px",
                  color: c.accent,
                  letterSpacing: "0.08em",
                }}>
                  {c.tag}
                </span>
              </div>

              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "20px",
                fontWeight: "700",
                color: "#ffffff",
                marginBottom: "22px",
                letterSpacing: "-0.01em",
              }}>
                {c.title}
              </h3>

              {/* Skills Pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {c.pills.map((p) => (
                  <span
                    key={p}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "8px",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "12px",
                      color: "#cbd5e1",
                      fontFamily: "var(--font-mono)",
                      transition: "all 0.2s ease",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = c.accent;
                      e.currentTarget.style.color = "#ffffff";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                      e.currentTarget.style.color = "#cbd5e1";
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
