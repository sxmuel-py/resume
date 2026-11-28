import React from 'react';
import { ShieldCheck, Award, Server, Layers, Cpu, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" style={{ padding: "120px 8vw", maxWidth: "1400px", margin: "0 auto" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        gap: "64px",
        alignItems: "start",
      }}>
        {/* Left Column: Narrative */}
        <div>
          <div className="stag r">Philosophy & Background</div>
          <h2 className="sh r">
            Building software that survives<br />
            <em>real-world adversary & network conditions.</em>
          </h2>

          <div className="abody r" style={{
            fontSize: "17.5px",
            lineHeight: "1.75",
            color: "var(--text-muted)",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}>
            <p>
              I am <strong>Samuel Olatidoye</strong>, a Systems Architect, Cybersecurity Specialist, and Founder of <strong style={{ color: "var(--text)" }}>NG SIMS</strong>. My career operates at the boundary where clean product engineering meets adversarial threat modeling.
            </p>
            <p>
              In African emerging markets, software cannot assume 100% constant power, uninterrupted fiber connectivity, or perfectly trained administrative users. I engineer platforms that are <em>natively partitioned</em>, <em>offline-first</em>, and <em>resilient to administrator compromise</em>.
            </p>
            <p>
              From architecting multi-tenant databases with immutable Postgres triggers and PGlite automated RLS test suites to engineering zero-trust access control across educational and enterprise infrastructures, I prioritize system integrity above hype.
            </p>
          </div>
        </div>

        {/* Right Column: Key Credentials Card */}
        <div className="r" style={{
          background: "var(--bg-card)",
          borderRadius: "24px",
          padding: "44px",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow-md)",
        }}>
          <div>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: "600",
              color: "var(--accent)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}>
              ACADEMIC FOUNDATION
            </div>
            <div style={{ fontSize: "20px", fontWeight: "700", color: "var(--text)", letterSpacing: "-0.01em" }}>
              B.Sc. Computer Science
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--text-muted)", marginTop: "2px" }}>
              Caleb University · Class of 2024
            </div>
          </div>

          <div style={{ height: "1px", background: "var(--border)" }} />

          <div>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: "600",
              color: "var(--accent)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}>
              ENGINEERING DISCIPLINES
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}>
              {[
                "Multi-Tenant PostgreSQL Row-Level Security (RLS)",
                "Full-Stack Next.js 16 (App Router & Server Actions)",
                "Offline-First Mutation Queues with IndexedDB",
                "Adversary Simulation & Vulnerability Remediation",
                "Enterprise Identity & Access Management (RBAC)",
              ].map((item, idx) => (
                <div key={idx} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "14px",
                  color: "var(--text-muted)",
                }}>
                  <CheckCircle size={15} color="var(--accent)" style={{ shrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ height: "1px", background: "var(--border)" }} />

          <div>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: "600",
              color: "var(--accent)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}>
              CURRENT INITIATIVE
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--text-muted)", lineHeight: "1.6" }}>
              Scaling <strong style={{ color: "var(--text)" }}>NG SIMS</strong> nationwide across Lagos, Abuja, Ibadan, Kano, and Asaba in institutional partnership with XANDA Technologies and Lotus/Sterling Bank financing.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
