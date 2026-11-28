import React from "react";
import { Briefcase, Building, ShieldCheck, Rocket, ArrowUpRight } from "lucide-react";

const Experience = () => {
  const trajectory = [
    {
      period: "2025 — Present",
      role: "Founder & Lead Systems Architect",
      company: "NG SIMS & Presence Pilot",
      tag: "Flagship Startup",
      description: "Architected a multi-tenant school operating system with subdomain routing and PostgreSQL Row-Level Security across 29 tables. Engineered offline-first IndexedDB score/attendance synchronization, automated Paystack payment disbursement, and the Presence Pilot automated attendance tracking engine.",
      skills: ["Next.js 16", "Supabase", "IndexedDB", "PostgreSQL RLS", "Paystack", "React"],
      link: "https://www.ngsims.com.ng",
    },
    {
      period: "June 2025 — Present",
      role: "IT Systems & Web Developer",
      company: "Children International School (CIS), Lagos",
      tag: "Enterprise IT",
      description: "Engineered and deployed an internal enterprise service desk platform. Directing M365 infrastructure, campus network access control, and ITIL workflows for international academic facilities.",
      skills: ["M365 Ecosystem", "Active Directory", "Network Security", "Enterprise ITIL"],
    },
    {
      period: "2024 — Present",
      role: "Cybersecurity Specialist & Penetration Tester",
      company: "Independent Security Consulting",
      tag: "Security Matrix",
      description: "Executing vulnerability assessments and authorization boundary audits for cloud platforms. Specializing in IDOR detection, session tampering defense, and database tenant isolation.",
      skills: ["Penetration Testing", "Threat Modeling", "Zero-Trust RBAC", "Burp Suite"],
    },
    {
      period: "2023 — 2024",
      role: "Junior Systems Developer",
      company: "Children's Way School (CWS), Lagos",
      tag: "Systems Engineering",
      description: "Built administrative tooling, student records portals, and reporting pipelines with emphasis on zero-data-loss and operational ergonomics.",
      skills: ["Web Systems", "Database Optimization", "UI/UX Ergonomics"],
    },
    {
      period: "Apr 2023 — Oct 2023",
      role: "Software Development Intern",
      company: "Powersoft Integrated Solutions",
      tag: "Enterprise ERP",
      description: "Engineered enterprise reporting templates with DevExpress and optimized MS SQL Server queries across commercial accounting modules.",
      skills: ["MS SQL Server", "DevExpress", "Query Tuning"],
    }
  ];

  return (
    <section id="experience" style={{
      padding: "100px 24px",
      maxWidth: "1100px",
      margin: "0 auto",
      position: "relative",
    }}>
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <div className="apple-badge" style={{ display: "inline-block", marginBottom: "14px" }}>
          Career Trajectory
        </div>
        <h2 className="apple-headline" style={{ fontSize: "clamp(32px, 4.5vw, 56px)", marginBottom: "16px" }}>
          Experience across mission-critical systems.
        </h2>
        <p className="apple-subheadline" style={{ fontSize: "17.5px", maxWidth: "600px", margin: "0 auto" }}>
          A documented history of building resilient infrastructure, founding bank-financed platforms, and testing security barriers.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {trajectory.map((t, idx) => (
          <div key={idx} className="apple-glass" style={{
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}>
            <div style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}>
              <div>
                <span style={{ fontSize: "12.5px", fontFamily: "var(--font-mono)", color: "var(--accent-apple)" }}>
                  {t.period}
                </span>
                <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#ffffff", marginTop: "2px" }}>
                  {t.role}
                </h3>
                <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                  {t.company}
                </div>
              </div>

              <div className="apple-badge">
                {t.tag}
              </div>
            </div>

            <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: "1.6" }}>
              {t.description}
            </p>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              paddingTop: "8px",
            }}>
              {t.skills.map((s) => (
                <span key={s} style={{
                  padding: "4px 10px",
                  borderRadius: "6px",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  fontSize: "11.5px",
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-mono)",
                }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
