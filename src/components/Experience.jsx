import React from "react";
import { Briefcase, Building, ShieldCheck, Rocket, ArrowUpRight } from "lucide-react";

const Experience = () => {
  const items = [
    {
      yr: "2025 — Present",
      role: "Founder & Lead Systems Architect",
      co: "NG SIMS (Nigerian School Information Management System)",
      badge: "Flagship Startup",
      desc: "Architected and deployed a multi-tenant school operating system supporting 100–500+ schools. Engineered offline-first IndexedDB score/attendance synchronization, Paystack automated reconciliation, WAEC/Primary Mastery grading engines, and sub-domain isolation with PostgreSQL RLS across 29 tables.",
      highlights: ["Multi-Tenant SaaS", "Next.js 16 + Supabase", "IndexedDB Offline", "Bank-Financed Scale"],
      accent: "#38bdf8",
      link: "https://www.ngsims.com.ng",
    },
    {
      yr: "June 2025 — Present",
      role: "IT Systems & Web Developer",
      co: "Children International School (CIS), Lagos",
      badge: "Enterprise IT",
      desc: "Designed and implemented an enterprise internal support workflow and ticketing platform. Directed M365 ecosystems, campus-wide network infrastructure, identity management, and operational security for top-tier international educational facilities.",
      highlights: ["Enterprise Helpdesk", "M365 & Active Directory", "Network Security", "ITIL Workflows"],
      accent: "#818cf8",
    },
    {
      yr: "2024 — Present",
      role: "Cybersecurity Specialist & Penetration Tester",
      co: "Independent Consulting & Security Auditing",
      badge: "Security & Auditing",
      desc: "Executing comprehensive vulnerability assessments, penetration testing, and access control boundary audits for web applications and cloud deployments. Specializing in IDOR detection, session tampering defense, and threat modeling.",
      highlights: ["Penetration Testing", "Threat Modeling", "RBAC Enforcement", "Zero-Trust Architecture"],
      accent: "#a855f7",
    },
    {
      yr: "2023 — 2024",
      role: "Junior Systems Developer",
      co: "Children's Way School (CWS), Lagos",
      badge: "Systems Development",
      desc: "Developed internal administrative tooling, student records portals, and reporting pipelines with a focus on data accuracy and user-centric ergonomics.",
      highlights: ["Internal Tools", "Database Optimization", "UI/UX Ergonomics"],
      accent: "#34d399",
    },
    {
      yr: "Apr 2023 — Oct 2023",
      role: "Software Development Intern",
      co: "Powersoft Integrated Solutions",
      badge: "Software Engineering",
      desc: "Engineered enterprise reporting templates using DevExpress and optimized MS SQL Server queries. Debugged core financial and inventory modules in collaborative engineering sprints.",
      highlights: ["MS SQL Server", "DevExpress", "Enterprise ERP", "Query Optimization"],
      accent: "#cbd5e1",
    }
  ];

  return (
    <section id="experience" style={{
      padding: "130px 8vw",
      maxWidth: "1400px",
      margin: "0 auto",
      position: "relative",
    }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "72px",
        alignItems: "start",
      }}>
        {/* Left Column Sticky Header */}
        <div style={{ position: "sticky", top: "120px" }}>
          <div className="stag r">Trajectory</div>
          <h2 className="sh r">
            A proven track record of<br />
            <em>solving mission-critical problems.</em>
          </h2>
          <p className="r" style={{
            fontSize: "17.5px",
            color: "rgba(226, 232, 240, 0.75)",
            lineHeight: "1.7",
            marginTop: "20px",
          }}>
            From early systems optimization to founding bank-financed multi-tenant platforms, here is the evolution of my work across engineering and security.
          </p>
        </div>

        {/* Right Column Timeline Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          {items.map((item, idx) => (
            <div
              key={idx}
              className="r glass-panel"
              style={{
                padding: "34px 30px",
                borderLeft: `3px solid ${item.accent}`,
              }}
            >
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                marginBottom: "12px",
              }}>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: item.accent,
                  fontWeight: "600",
                }}>
                  {item.yr}
                </span>

                <span style={{
                  padding: "4px 10px",
                  borderRadius: "999px",
                  background: `${item.accent}15`,
                  border: `1px solid ${item.accent}30`,
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  color: item.accent,
                }}>
                  {item.badge}
                </span>
              </div>

              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "20px",
                fontWeight: "700",
                color: "#ffffff",
                marginBottom: "4px",
              }}>
                {item.role}
              </h3>

              <div style={{
                fontSize: "14px",
                fontWeight: "500",
                color: "var(--text-muted)",
                marginBottom: "16px",
              }}>
                {item.co}
              </div>

              <p style={{
                fontSize: "14.5px",
                color: "rgba(226, 232, 240, 0.72)",
                lineHeight: "1.65",
                marginBottom: "20px",
              }}>
                {item.desc}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {item.highlights.map((h) => (
                  <span
                    key={h}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "11.5px",
                      fontFamily: "var(--font-mono)",
                      color: "#cbd5e1",
                    }}
                  >
                    {h}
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

export default Experience;
