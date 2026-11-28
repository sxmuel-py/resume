import React from "react";
import { ArrowUpRight, Shield, Cpu, MapPin, Database, ChevronRight, Activity } from "lucide-react";

const Hero = () => {
  return (
    <section id="hero" style={{
      minHeight: "92vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "140px 24px 80px",
      position: "relative",
      maxWidth: "1100px",
      margin: "0 auto",
      width: "100%",
    }}>
      {/* Floating status pill */}
      <div className="apple-glass-pill r" style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        padding: "8px 18px",
        marginBottom: "32px",
      }}>
        <span style={{
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: "#30d158",
          boxShadow: "0 0 10px rgba(48, 209, 88, 0.6)",
        }} />
        <span style={{
          fontSize: "13px",
          fontWeight: "500",
          color: "var(--text-primary)",
          letterSpacing: "-0.01em",
        }}>
          Founder · NG SIMS &amp; Presence Pilot
        </span>
        <span style={{ color: "var(--text-tertiary)" }}>·</span>
        <span style={{
          fontSize: "12.5px",
          color: "var(--text-secondary)",
        }}>
          Lagos, Nigeria
        </span>
      </div>

      {/* Massive Headline */}
      <h1 className="apple-headline r" style={{
        fontSize: "clamp(44px, 7.5vw, 92px)",
        lineHeight: "1.06",
        marginBottom: "24px",
        maxWidth: "960px",
      }}>
        Engineering systems with zero tolerance for failure.
      </h1>

      {/* Subheadline */}
      <p className="apple-subheadline r" style={{
        fontSize: "clamp(18px, 2.2vw, 23px)",
        maxWidth: "740px",
        lineHeight: "1.55",
        marginBottom: "44px",
      }}>
        I'm <span style={{ color: "#ffffff", fontWeight: "600" }}>Samuel Olatidoye</span>. Systems Architect and Software Developer creating <strong style={{ color: "#2997ff" }}>NG SIMS</strong> and <strong style={{ color: "#30d158" }}>Presence Pilot</strong>, with a focus on multi-tenant databases, offline synchronization, and practical defensive security.
      </p>

      {/* CTAs */}
      <div className="r" style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "16px",
        marginBottom: "60px",
      }}>
        <a
          href="#journey"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("journey");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="apple-btn-primary"
        >
          <span>Explore Projects</span>
          <ChevronRight size={16} />
        </a>

        <a
          href="https://www.ngsims.com.ng"
          target="_blank"
          rel="noopener noreferrer"
          className="apple-btn-secondary"
        >
          <span>NG SIMS</span>
          <ArrowUpRight size={15} style={{ opacity: 0.7 }} />
        </a>
      </div>

      {/* 3 Telemetry Pillars */}
      <div className="r apple-glass" style={{
        width: "100%",
        maxWidth: "940px",
        padding: "28px 36px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "28px",
        textAlign: "left",
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-apple)" }}>
            <Database size={16} />
            <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase" }}>SAAS ARCHITECTURE</span>
          </div>
          <div style={{ fontSize: "16px", fontWeight: "600", color: "#ffffff" }}>NG SIMS</div>
          <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Multi-tenant school operating system with subdomain routing &amp; RLS isolation.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-emerald)" }}>
            <Activity size={16} />
            <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase" }}>ATTENDANCE INTELLIGENCE</span>
          </div>
          <div style={{ fontSize: "16px", fontWeight: "600", color: "#ffffff" }}>Presence Pilot</div>
          <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Automated presence tracking, student verification, and check-in audit pipelines.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-cyan)" }}>
            <Shield size={16} />
            <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase" }}>DEFENSIVE CORE</span>
          </div>
          <div style={{ fontSize: "16px", fontWeight: "600", color: "#ffffff" }}>Zero-Trust Matrix</div>
          <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Database-level tenant boundaries and authorization verification.</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
