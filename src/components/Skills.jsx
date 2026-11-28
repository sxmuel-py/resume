import React from 'react';
import { Shield, Code2, Layout, Server, Database, Lock, Terminal, Wrench } from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      icon: <Shield size={24} strokeWidth={2} />,
      title: "Security & Auditing",
      pills: [
        "Vulnerability Assessment",
        "Penetration Testing",
        "Row-Level Security (RLS)",
        "Zero-Trust RBAC",
        "Session Tampering Defense",
        "Burp Suite & OWASP",
        "Threat Modeling",
        "Network Enumeration"
      ]
    },
    {
      icon: <Layout size={24} strokeWidth={2} />,
      title: "Modern Full-Stack",
      pills: [
        "Next.js 16 (App Router)",
        "React 19 & React 18",
        "TypeScript",
        "Server Actions",
        "IndexedDB Mutation Queues",
        "Tailwind CSS & CSS Modules",
        "REST & RPC APIs"
      ]
    },
    {
      icon: <Database size={24} strokeWidth={2} />,
      title: "Databases & Architecture",
      pills: [
        "PostgreSQL (Multi-Tenant)",
        "Supabase",
        "PGlite Embedded DB",
        "MS SQL Server",
        "Database Migrations",
        "Connection Pooling",
        "Immutable Audit Logs"
      ]
    },
    {
      icon: <Server size={24} strokeWidth={2} />,
      title: "Infrastructure & Ops",
      pills: [
        "Linux Server Administration",
        "Active Directory & M365",
        "Cloudflare & Vercel V10 API",
        "Docker Containerization",
        "Git & CI/CD Pipelines",
        "Campus Network Security",
        "ITIL Enterprise Standards"
      ]
    },
  ];

  return (
    <section id="skills" style={{
      background: "var(--bg-subtle)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
      padding: "120px 8vw",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          alignItems: "end",
          marginBottom: "64px"
        }}>
          <div>
            <div className="stag r">Core Competencies</div>
            <h2 className="sh r">A comprehensive<br /><em>technical foundation.</em></h2>
          </div>
          <p className="r" style={{
            fontSize: "17.5px",
            lineHeight: "1.7",
            color: "var(--text-muted)",
          }}>
            Specializing in the intersection of secure infrastructure design and high-performance full-stack web engineering.
          </p>
        </div>

        {/* 4-Box Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "28px"
        }}>
          {categories.map((cat, i) => (
            <div key={i} className="card-hover-effect r" style={{
              padding: "36px",
              display: "flex",
              flexDirection: "column",
            }}>
              <div style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "var(--accent-light)",
                color: "var(--accent)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px",
              }}>
                {cat.icon}
              </div>

              <h3 style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "var(--text)",
                letterSpacing: "-0.015em",
                marginBottom: "20px",
              }}>
                {cat.title}
              </h3>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {cat.pills.map((p, pi) => (
                  <span key={pi} className="pill" style={{ fontSize: "12px" }}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
