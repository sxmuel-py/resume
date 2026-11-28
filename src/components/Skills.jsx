import React from "react";
import { Shield, Layout, Server, Database, Cpu, CheckCircle } from "lucide-react";

const Skills = () => {
  const domains = [
    {
      title: "Security & Penetration Testing",
      badge: "Zero-Trust · RLS",
      description: "Auditing multi-tenant boundary isolation, session integrity, and identity escalation surfaces.",
      items: [
        "Vulnerability Assessment & Pentesting",
        "PostgreSQL Row-Level Security (RLS)",
        "Zero-Trust RBAC & Session Protection",
        "Burp Suite & OWASP Top 10",
        "Threat Modeling & Surface Mapping",
      ]
    },
    {
      title: "Modern Full-Stack & Spatial Web",
      badge: "Next.js 16 · Three.js",
      description: "Building production web applications with high-fidelity graphics and robust state machines.",
      items: [
        "Next.js 16 (App Router) & Server Actions",
        "Three.js & WebGL Spatial Experiences",
        "TypeScript & React 19 / 18",
        "IndexedDB Offline Mutation Queues",
        "Tailwind CSS & Spatial Glassmorphism",
      ]
    },
    {
      title: "Databases & High-Scale Architecture",
      badge: "Multi-Tenant · Supabase",
      description: "Engineering data persistence layers that guarantee zero cross-tenant contamination.",
      items: [
        "PostgreSQL Multi-Tenant Schema Partitioning",
        "Supabase Realtime & Auth Triggers",
        "PGlite Embedded DB Test Runners",
        "MS SQL Server & Query Optimization",
        "Immutable Audit Logs & Write Locks",
      ]
    },
    {
      title: "Infrastructure & Enterprise Operations",
      badge: "Cloudflare · Linux",
      description: "Managing enterprise edge routing, identity providers, and compliance workflows.",
      items: [
        "Linux Server Administration & Hardening",
        "Cloudflare Edge Routing & Vercel V10 API",
        "Active Directory & Microsoft 365",
        "Docker Containerization & CI/CD",
        "ITIL Enterprise Standards & Paystack APIs",
      ]
    }
  ];

  return (
    <section id="skills" style={{
      padding: "100px 24px",
      maxWidth: "1200px",
      margin: "0 auto",
      position: "relative",
    }}>
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <div className="apple-badge" style={{ display: "inline-block", marginBottom: "14px" }}>
          Core Competencies
        </div>
        <h2 className="apple-headline" style={{ fontSize: "clamp(32px, 4.5vw, 56px)", marginBottom: "16px" }}>
          Capabilities engineered for scale.
        </h2>
        <p className="apple-subheadline" style={{ fontSize: "17.5px", maxWidth: "600px", margin: "0 auto" }}>
          A battle-tested spectrum covering kernel-level security audits to fluid, spatial user experiences.
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
        gap: "24px",
      }}>
        {domains.map((d, i) => (
          <div key={i} className="apple-glass" style={{
            padding: "32px 28px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}>
            <div>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}>
                <span className="apple-badge" style={{ fontSize: "10.5px" }}>{d.badge}</span>
              </div>

              <h3 style={{
                fontSize: "19px",
                fontWeight: "600",
                color: "#ffffff",
                marginBottom: "8px",
                letterSpacing: "-0.01em",
              }}>
                {d.title}
              </h3>

              <p style={{
                fontSize: "13.5px",
                color: "var(--text-secondary)",
                lineHeight: "1.5",
                marginBottom: "24px",
              }}>
                {d.description}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {d.items.map((item, idx) => (
                  <div key={idx} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13px",
                    color: "var(--text-primary)",
                  }}>
                    <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#2997ff" }} />
                    <span>{item}</span>
                  </div>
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
