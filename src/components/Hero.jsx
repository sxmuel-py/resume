import React from "react";
import { ArrowUpRight, Shield, Cpu, Sparkles, MapPin, Database, ChevronRight, Layers, Lock, Terminal } from "lucide-react";

const Hero = ({ onExploreJourney }) => {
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
      {/* Apple-style floating category pill */}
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
          Founder &amp; Systems Architect · NG SIMS
        </span>
        <span style={{ color: "var(--text-tertiary)" }}>·</span>
        <span style={{
          fontSize: "12.5px",
          color: "var(--text-secondary)",
        }}>
          Lagos, Nigeria
        </span>
      </div>

      {/* Massive Apple Hero Headline */}
      <h1 className="apple-headline r" style={{
        fontSize: "clamp(46px, 8vw, 96px)",
        lineHeight: "1.04",
        marginBottom: "24px",
        maxWidth: "960px",
      }}>
        Engineering systems with zero tolerance for failure.
      </h1>

      {/* Apple Pro Subheadline */}
      <p className="apple-subheadline r" style={{
        fontSize: "clamp(19px, 2.4vw, 24px)",
        maxWidth: "760px",
        lineHeight: "1.5",
        marginBottom: "44px",
      }}>
        I'm <span style={{ color: "#ffffff", fontWeight: "600" }}>Samuel Olatidoye</span>. I architect resilient multi-tenant SaaS, offline-first institutional databases, and mission-critical zero-trust infrastructure.
      </p>

      {/* Apple Segment CTA Strip */}
      <div className="r" style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "16px",
        marginBottom: "64px",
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
          <span>Experience The Journey</span>
          <ChevronRight size={16} />
        </a>

        <a
          href="https://www.ngsims.com.ng"
          target="_blank"
          rel="noopener noreferrer"
          className="apple-btn-secondary"
        >
          <span>Launch NG SIMS</span>
          <ArrowUpRight size={15} style={{ opacity: 0.7 }} />
        </a>
      </div>

      {/* Apple HIG 3-Pillar Telemetry Grid */}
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
            <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase" }}>FLAGSHIP CLUSTER</span>
          </div>
          <div style={{ fontSize: "16px", fontWeight: "600", color: "#ffffff" }}>NG SIMS Multi-Tenant</div>
          <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>100–500+ Nigerian institutions supported by Lotus &amp; Sterling Bank.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-cyan)" }}>
            <Cpu size={16} />
            <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase" }}>RESILIENCY MODEL</span>
          </div>
          <div style={{ fontSize: "16px", fontWeight: "600", color: "#ffffff" }}>Offline-First Mutation Queue</div>
          <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>IndexedDB local persistence with zero loss during power or network outages.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-emerald)" }}>
            <Shield size={16} />
            <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase" }}>DEFENSIVE CORE</span>
          </div>
          <div style={{ fontSize: "16px", fontWeight: "600", color: "#ffffff" }}>PostgreSQL RLS Engine</div>
          <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Database-level tenant boundaries with automated PGlite verification.</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
