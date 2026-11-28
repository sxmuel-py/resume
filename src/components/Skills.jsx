import React from "react";
import { Shield, Layout, Database } from "lucide-react";

const Skills = () => {
  const domains = [
    {
      title: "Security & Penetration Testing",
      badge: "Zero-Trust",
      description: "Auditing multi-tenant boundary isolation, session tampering, and application authorization surfaces.",
      items: [
        "Vulnerability Assessment & Pentesting",
        "PostgreSQL Row-Level Security (RLS)",
        "Zero-Trust RBAC & Session Defense",
        "Threat Modeling & Surface Mapping",
      ]
    },
    {
      title: "Full-Stack & Systems Architecture",
      badge: "Next.js · TypeScript",
      description: "Engineering production SaaS, offline-first data engines, and clean web applications.",
      items: [
        "Next.js 16 (App Router) & React",
        "TypeScript & Node.js",
        "IndexedDB Offline Mutation Queues",
        "RESTful APIs & Webhooks Integration",
      ]
    },
    {
      title: "Databases & Cloud Infrastructure",
      badge: "PostgreSQL · Linux",
      description: "Designing reliable multi-tenant databases, migrations, and hardened server environments.",
      items: [
        "PostgreSQL & Supabase Multi-Tenancy",
        "Linux Server Administration",
        "Schema Migrations & Connection Pooling",
        "Cloudflare Edge & Docker Containers",
      ]
    }
  ];

  return (
    <section id="skills" style={{
      padding: "90px 24px",
      maxWidth: "1100px",
      margin: "0 auto",
      position: "relative",
    }}>
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <div className="apple-badge" style={{ display: "inline-block", marginBottom: "14px" }}>
          Core Competencies
        </div>
        <h2 className="apple-headline" style={{ fontSize: "clamp(30px, 4.5vw, 50px)", marginBottom: "14px" }}>
          Focused engineering toolkit.
        </h2>
        <p className="apple-subheadline" style={{ fontSize: "16.5px", maxWidth: "540px", margin: "0 auto" }}>
          A lean, battle-tested stack centered on security, architecture, and resilience.
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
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
