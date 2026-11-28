import React from 'react';
import Typewriter from './Typewriter';
import { ArrowUpRight, Shield, Terminal, Sparkles, MapPin } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "160px 8vw 100px",
      position: "relative",
      maxWidth: "1400px",
      margin: "0 auto",
      width: "100%",
    }}>
      {/* Top Status Pill */}
      <div className="hero-eyebrow r" style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        padding: "8px 16px",
        borderRadius: "9999px",
        background: "var(--badge-bg)",
        border: "1px solid var(--border)",
        width: "fit-content",
        marginBottom: "28px",
      }}>
        <span style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "var(--success)",
          boxShadow: "0 0 10px var(--success)",
        }} />
        <span style={{
          fontSize: "13px",
          fontWeight: "600",
          color: "var(--text)",
          letterSpacing: "-0.01em",
        }}>
          Founder & Systems Architect at NG SIMS
        </span>
        <span style={{ color: "var(--border-strong)" }}>•</span>
        <span style={{
          fontSize: "12.5px",
          color: "var(--text-muted)",
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}>
          <MapPin size={13} /> Lagos, Nigeria
        </span>
      </div>

      {/* Main Headline */}
      <h1 className="hero-name r" style={{
        fontSize: "clamp(40px, 7.5vw, 92px)",
        fontWeight: "800",
        lineHeight: "1.08",
        letterSpacing: "-0.04em",
        marginBottom: "28px",
        color: "var(--text)",
        maxWidth: "1150px",
      }}>
        <span>Engineering resilient software &</span>{" "}
        <span style={{ color: "var(--accent)" }}>
          <Typewriter phrases={[
            "bulletproof systems.",
            "multi-tenant SaaS.",
            "offline-first platforms.",
            "high-scale architecture."
          ]} />
        </span>
      </h1>

      {/* Subheading / Value Proposition */}
      <p className="hero-role r" style={{
        fontSize: "clamp(18px, 2.2vw, 22px)",
        color: "var(--text-muted)",
        maxWidth: "820px",
        lineHeight: "1.55",
        marginBottom: "44px",
        fontWeight: "400",
      }}>
        I'm <strong style={{ color: "var(--text)", fontWeight: "600" }}>Samuel Olatidoye</strong>. I combine deep cybersecurity auditing with full-stack systems engineering to build mission-critical products that handle real-world scale and network realities.
      </p>

      {/* CTAs */}
      <div className="hero-btns r" style={{
        display: "flex",
        gap: "16px",
        alignItems: "center",
        flexWrap: "wrap",
        marginBottom: "64px",
      }}>
        <a href="#projects" className="btn-a btn-accent">
          Explore Flagship Work <ArrowUpRight size={17} />
        </a>
        <a href="#experience" className="btn-a btn-ghost">
          View Experience
        </a>
        <a href="#contact" className="btn-a btn-fill">
          Get in Touch
        </a>
      </div>

      {/* Proof / Live Metrics Strip */}
      <div className="hero-stats r" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "24px",
        padding: "24px 32px",
        borderRadius: "20px",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        maxWidth: "960px",
        boxShadow: "var(--shadow-sm)",
      }}>
        <div>
          <div style={{ fontSize: "28px", fontWeight: "800", color: "var(--text)", letterSpacing: "-0.03em" }}>
            100–500+
          </div>
          <div style={{ fontSize: "12.5px", color: "var(--text-muted)", fontWeight: "500", marginTop: "2px" }}>
            School Capacity Architected (NG SIMS)
          </div>
        </div>
        <div>
          <div style={{ fontSize: "28px", fontWeight: "800", color: "var(--accent)", letterSpacing: "-0.03em" }}>
            Multi-Tenant
          </div>
          <div style={{ fontSize: "12.5px", color: "var(--text-muted)", fontWeight: "500", marginTop: "2px" }}>
            PGlite & Postgres RLS Row Isolation
          </div>
        </div>
        <div>
          <div style={{ fontSize: "28px", fontWeight: "800", color: "var(--text)", letterSpacing: "-0.03em" }}>
            Offline-First
          </div>
          <div style={{ fontSize: "12.5px", color: "var(--text-muted)", fontWeight: "500", marginTop: "2px" }}>
            IndexedDB Resilient Queueing
          </div>
        </div>
        <div>
          <div style={{ fontSize: "28px", fontWeight: "800", color: "var(--success)", letterSpacing: "-0.03em" }}>
            Security-First
          </div>
          <div style={{ fontSize: "12.5px", color: "var(--text-muted)", fontWeight: "500", marginTop: "2px" }}>
            Zero-Trust RBAC & Automated Audits
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
