import React from 'react';
import Typewriter from './Typewriter';
import { ArrowUpRight, ShieldCheck, Terminal, Sparkles, MapPin, Cpu, Database, Activity } from 'lucide-react';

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
        padding: "8px 18px",
        borderRadius: "9999px",
        background: "rgba(15, 23, 42, 0.75)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(56, 189, 248, 0.25)",
        width: "fit-content",
        marginBottom: "32px",
        boxShadow: "0 0 20px -5px rgba(56, 189, 248, 0.25)",
      }}>
        <span style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "#34d399",
          boxShadow: "0 0 12px #34d399",
          display: "inline-block",
        }} />
        <span style={{
          fontSize: "12.5px",
          fontWeight: "600",
          fontFamily: "var(--font-mono)",
          color: "#f8fafc",
          letterSpacing: "0.02em",
        }}>
          FOUNDER & CHIEF ARCHITECT · NG SIMS
        </span>
        <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>|</span>
        <span style={{
          fontSize: "12px",
          color: "var(--text-muted)",
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}>
          <MapPin size={12} color="#38bdf8" /> Lagos, Nigeria
        </span>
      </div>

      {/* Main Cinematic Title */}
      <h1 className="hero-name r" style={{
        fontFamily: "var(--font-display)",
        fontSize: "clamp(44px, 8vw, 98px)",
        fontWeight: "800",
        lineHeight: "1.04",
        letterSpacing: "-0.04em",
        marginBottom: "32px",
        color: "#ffffff",
        maxWidth: "1150px",
      }}>
        <span>Engineering resilient software &amp;</span>{" "}
        <span style={{
          background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          display: "inline-block",
        }}>
          <Typewriter phrases={[
            "bulletproof systems.",
            "multi-tenant SaaS.",
            "offline-first platforms.",
            "high-scale architecture."
          ]} />
        </span>
      </h1>

      {/* Hero Narrative / Description */}
      <p className="hero-role r" style={{
        fontSize: "clamp(18px, 2.2vw, 22px)",
        color: "rgba(226, 232, 240, 0.8)",
        maxWidth: "840px",
        lineHeight: "1.6",
        marginBottom: "44px",
        letterSpacing: "-0.01em",
        fontWeight: "400",
      }}>
        I'm <strong style={{ color: "#ffffff", fontWeight: "600" }}>Samuel Olatidoye</strong>, a Systems Architect and Creative Developer specializing in zero-compromise security, multi-tenant databases, and mission-critical offline architectures. Creator of <strong style={{ color: "#38bdf8" }}>NG SIMS</strong>.
      </p>

      {/* CTAs */}
      <div className="hero-actions r" style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "18px",
        alignItems: "center",
        marginBottom: "72px",
      }}>
        <a href="#projects" className="btn-primary">
          <span>Explore Featured Systems</span>
          <ArrowUpRight size={18} />
        </a>
        <a
          href="https://www.ngsims.com.ng"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <Sparkles size={16} color="#38bdf8" />
          <span>Launch NG SIMS Platform</span>
          <ArrowUpRight size={15} />
        </a>
        <a href="#contact" className="btn-secondary">
          <span>Get in Touch</span>
        </a>
      </div>

      {/* Futuristic Real-Time Diagnostics Terminal Widget */}
      <div className="r glass-panel" style={{
        padding: "24px 32px",
        maxWidth: "920px",
        border: "1px solid rgba(56, 189, 248, 0.2)",
        background: "rgba(10, 14, 24, 0.7)",
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "18px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingBottom: "12px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ef4444" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f59e0b" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#10b981" }} />
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--text-muted)",
              marginLeft: "8px",
            }}>
              system_telemetry.v2.sh
            </span>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "#34d399",
          }}>
            <Activity size={13} className="animate-pulse" />
            <span>ALL NODES HEALTHY · 99.98% UPTIME</span>
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
          fontFamily: "var(--font-mono)",
        }}>
          <div>
            <div style={{ fontSize: "11px", color: "var(--text-dim)", marginBottom: "4px" }}>FLAGSHIP CLUSTER</div>
            <div style={{ fontSize: "14px", color: "#f8fafc", fontWeight: "600" }}>NG SIMS Multi-Tenant</div>
            <div style={{ fontSize: "11px", color: "#38bdf8", marginTop: "2px" }}>Subdomain RLS Engine</div>
          </div>

          <div>
            <div style={{ fontSize: "11px", color: "var(--text-dim)", marginBottom: "4px" }}>INSTITUTION CAPACITY</div>
            <div style={{ fontSize: "14px", color: "#f8fafc", fontWeight: "600" }}>100 - 500+ Schools</div>
            <div style={{ fontSize: "11px", color: "#34d399", marginTop: "2px" }}>Lotus &amp; Sterling Banked</div>
          </div>

          <div>
            <div style={{ fontSize: "11px", color: "var(--text-dim)", marginBottom: "4px" }}>DEFENSE MATRIX</div>
            <div style={{ fontSize: "14px", color: "#f8fafc", fontWeight: "600" }}>Immutable Triggers</div>
            <div style={{ fontSize: "11px", color: "#a855f7", marginTop: "2px" }}>Zero Cross-Tenant Leakage</div>
          </div>

          <div>
            <div style={{ fontSize: "11px", color: "var(--text-dim)", marginBottom: "4px" }}>CORE FOCUS</div>
            <div style={{ fontSize: "14px", color: "#f8fafc", fontWeight: "600" }}>Offline-First Sync</div>
            <div style={{ fontSize: "11px", color: "#f59e0b", marginTop: "2px" }}>IndexedDB + PostgreSQL</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
