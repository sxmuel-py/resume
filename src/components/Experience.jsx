import React from "react";
import { Briefcase, Building, ShieldCheck, Rocket } from "lucide-react";

const Experience = () => {
  const items = [
    {
      yr: "2025 — Present",
      role: "Founder & Lead Systems Architect",
      co: "NG SIMS (Nigerian School Information Management System)",
      badge: "Flagship Startup",
      desc: "Architected and deployed a multi-tenant school operating system supporting 100+ schools. Engineered offline-first IndexedDB score/attendance synchronization, Paystack automated reconciliation, WAEC/Primary Mastery grading engines, and sub-domain isolation with PostgreSQL RLS across 29 tables.",
      highlights: ["Multi-Tenant SaaS", "Next.js 16 + Supabase", "IndexedDB Offline", "Bank-Financed Scale"]
    },
    {
      yr: "June 2025 — Present",
      role: "IT Systems & Web Developer",
      co: "Children International School (CIS), Lagos",
      badge: "Enterprise IT",
      desc: "Designed and implemented an enterprise internal support workflow and ticketing platform. Directed M365 ecosystems, campus-wide network infrastructure, identity management, and operational security for top-tier international educational facilities.",
      highlights: ["Enterprise Helpdesk", "M365 & Active Directory", "Network Security", "ITIL Workflows"]
    },
    {
      yr: "2024 — Present",
      role: "Cybersecurity Specialist & Penetration Tester",
      co: "Independent Consulting & Security Auditing",
      badge: "Security & Auditing",
      desc: "Executing comprehensive vulnerability assessments, penetration testing, and access control boundary audits for web applications and cloud deployments. Specializing in IDOR detection, session tampering defense, and threat modeling.",
      highlights: ["Penetration Testing", "Threat Modeling", "RBAC Enforcement", "Zero-Trust Architecture"]
    },
    {
      yr: "2023 — 2024",
      role: "Junior Systems Developer",
      co: "Children's Way School (CWS), Lagos",
      badge: "Systems Development",
      desc: "Developed internal administrative tooling, student records portals, and reporting pipelines with a focus on data accuracy and user-centric ergonomics.",
      highlights: ["Internal Tools", "Database Optimization", "UI/UX Ergonomics"]
    },
    {
      yr: "Apr 2023 — Oct 2023",
      role: "Software Development Intern",
      co: "Powersoft Integrated Solutions",
      badge: "Software Engineering",
      desc: "Engineered enterprise reporting templates using DevExpress and optimized MS SQL Server queries. Debugged core financial and inventory modules in collaborative engineering sprints.",
      highlights: ["MS SQL Server", "DevExpress", "Enterprise ERP", "Query Optimization"]
    }
  ];

  return (
    <section id="experience" style={{
      background: "var(--bg-subtle)",
      padding: "120px 8vw",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div className="ex-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "80px",
          alignItems: "start"
        }}>
          {/* Left Column Sticky Header */}
          <div className="ex-left" style={{ position: "sticky", top: "120px" }}>
            <div className="stag r">Trajectory</div>
            <h2 className="sh r">A proven track record of<br /><em>solving hard problems.</em></h2>
            <div className="abody r" style={{
              fontSize: "17.5px",
              color: "var(--text-muted)",
              lineHeight: "1.7",
              marginTop: "20px"
            }}>
              From hands-on IT infrastructure engineering in premier educational institutions to founding and architecting a bank-financed national edtech SaaS platform.
            </div>

            <div style={{ marginTop: "36px" }}>
              <a href="/Samuel_Olatidoye_CV.docx" download="Samuel_Olatidoye_CV.docx" className="btn-a btn-fill">
                Download Official Resume (DOCX)
              </a>
            </div>
          </div>

          {/* Right Column Timeline */}
          <div className="timeline" style={{ position: "relative", paddingLeft: "36px" }}>
            {/* Timeline Line */}
            <div style={{
              position: "absolute",
              left: "11px",
              top: "12px",
              bottom: "12px",
              width: "2px",
              background: "var(--border)",
            }} />

            {items.map((it, i) => (
              <div key={i} className="ti r" style={{ marginBottom: "52px", position: "relative" }}>
                {/* Timeline Dot */}
                <div style={{
                  position: "absolute",
                  left: "-36px",
                  top: "6px",
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  background: "var(--bg-card)",
                  border: i === 0 ? "2px solid var(--accent)" : "2px solid var(--border-strong)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 2,
                }}>
                  <div style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: i === 0 ? "var(--accent)" : "var(--text-muted)",
                  }} />
                </div>

                {/* Card Container */}
                <div style={{
                  background: "var(--bg-card)",
                  padding: "32px",
                  borderRadius: "20px",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow-sm)",
                  transition: "all 0.3s ease",
                }}>
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "8px",
                  }}>
                    <span style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "var(--accent)",
                    }}>
                      {it.yr}
                    </span>
                    <span className="pill" style={{ fontSize: "11.5px", padding: "4px 10px" }}>
                      {it.badge}
                    </span>
                  </div>

                  <h3 style={{
                    fontSize: "22px",
                    fontWeight: "700",
                    color: "var(--text)",
                    letterSpacing: "-0.015em",
                    marginBottom: "4px",
                  }}>
                    {it.role}
                  </h3>

                  <div style={{
                    fontSize: "14.5px",
                    fontWeight: "600",
                    color: "var(--text-muted)",
                    marginBottom: "16px",
                  }}>
                    {it.co}
                  </div>

                  <p style={{
                    fontSize: "15.5px",
                    lineHeight: "1.65",
                    color: "var(--text-muted)",
                    marginBottom: "20px",
                  }}>
                    {it.desc}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {it.highlights.map((h, hi) => (
                      <span key={hi} style={{
                        fontSize: "12px",
                        fontWeight: "500",
                        padding: "4px 10px",
                        background: "var(--bg-subtle)",
                        borderRadius: "6px",
                        color: "var(--text)",
                        border: "1px solid var(--border)",
                      }}>
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
