import React from 'react';
import { ShieldCheck, Award, Server, Layers, Cpu, CheckCircle, Terminal, Lock } from 'lucide-react';

const About = () => {
  return (
    <section id="about" style={{
      padding: "130px 8vw",
      maxWidth: "1400px",
      margin: "0 auto",
      position: "relative",
    }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        gap: "64px",
        alignItems: "start",
      }}>
        {/* Left Column: Narrative */}
        <div>
          <div className="stag r">Engineering Philosophy &amp; Core Vector</div>
          <h2 className="sh r">
            Building software that survives<br />
            <em>real-world adversary &amp; offline conditions.</em>
          </h2>

          <div className="r" style={{
            fontSize: "17.5px",
            lineHeight: "1.75",
            color: "rgba(226, 232, 240, 0.78)",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}>
            <p>
              I am <strong style={{ color: "#ffffff" }}>Samuel Olatidoye</strong>, a Systems Architect, Cybersecurity Specialist, and Founder of <strong style={{ color: "#38bdf8" }}>NG SIMS</strong>. My engineering operates at the intersection of creative systems design, deep threat modeling, and high-performance engineering.
            </p>
            <p>
              In African institutional landscapes, software cannot afford the luxury of assuming uninterrupted high-speed internet, continuous power, or perfect administrative vigilance. I build systems that are <em style={{ color: "#38bdf8" }}>natively isolated</em>, <em style={{ color: "#818cf8" }}>offline-first with IndexedDB mutation queues</em>, and <em style={{ color: "#34d399" }}>resilient to administrator-level breach attempts</em>.
            </p>
            <p>
              Whether deploying automated PostgreSQL row-level security test runners, engineering zero-trust access control for enterprise campus networks, or crafting high-performance creative developer experiences, I value mathematical correctness and durability above superficial hype.
            </p>
          </div>
        </div>

        {/* Right Column: Credentials & Pillars Card */}
        <div className="r glass-panel" style={{
          padding: "44px 38px",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          border: "1px solid rgba(56, 189, 248, 0.2)",
          background: "linear-gradient(145deg, rgba(14, 19, 36, 0.8) 0%, rgba(8, 11, 20, 0.9) 100%)",
        }}>
          <div>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: "600",
              color: "#38bdf8",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}>
              // ACADEMIC FOUNDATION
            </div>
            <div style={{ fontSize: "21px", fontWeight: "700", color: "#ffffff", letterSpacing: "-0.01em", fontFamily: "var(--font-display)" }}>
              B.Sc. Computer Science
            </div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", marginTop: "4px" }}>
              Caleb University · Class of 2024
            </div>
          </div>

          <div style={{ height: "1px", background: "rgba(255, 255, 255, 0.08)" }} />

          <div>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: "600",
              color: "#818cf8",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}>
              // CORE ARCHITECTURAL PILLARS
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { title: "Immutable Multi-Tenancy", desc: "No reliance on application-layer filters. Triggers and RLS enforce boundary isolation in the database engine." },
                { title: "Offline-First Resiliency", desc: "IndexedDB client mutation queues with background sync ensure zero operational downtime during blackouts." },
                { title: "Defensive Offensive Security", desc: "Proactive penetration testing, session hijacking prevention, and RBAC privilege separation." },
              ].map((p, i) => (
                <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <div style={{ marginTop: "4px", color: "#34d399" }}>
                    <CheckCircle size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: "14.5px", fontWeight: "600", color: "#f8fafc" }}>{p.title}</div>
                    <div style={{ fontSize: "13px", color: "rgba(226, 232, 240, 0.65)", lineHeight: "1.5", marginTop: "2px" }}>{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
