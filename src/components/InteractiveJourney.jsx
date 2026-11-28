import React, { useState } from "react";
import { ArrowUpRight, Github, ExternalLink, ShieldCheck, Database, Layers, Sparkles, Terminal, Cpu, Lock, CheckCircle2, ChevronRight, Activity } from "lucide-react";

/**
 * Apple-grade Interactive Journey & Experience System.
 * Lets the visitor walk through Samuel's work step-by-step or filter by dimension.
 */
const InteractiveJourney = () => {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      id: "flagship",
      title: "NG SIMS",
      badge: "Stage 01 · Flagship Enterprise",
      subtitle: "Multi-Tenant School Information Management Operating System",
      pitch: "Engineered specifically for Nigerian institutional realities: intermittent power, unstable broadband, and stringent audit requirements.",
      deepDive: [
        {
          label: "Multi-Tenant Partitioning",
          value: "Subdomain-per-school routing backed by PostgreSQL Row-Level Security across 29 tables, preventing any cross-school data leakage.",
        },
        {
          label: "Offline-First Synchronization",
          value: "Client-side IndexedDB mutation queues buffer academic grades and daily attendance during outages and silently reconcile on reconnection.",
        },
        {
          label: "Financial Infrastructure",
          value: "Direct Paystack integration with automated school fee splitting, fee-reminder webhooks, and institutional financing via Lotus & Sterling Bank.",
        },
        {
          label: "Curriculum Engines",
          value: "Dynamic computation for WAEC/NECO 9-point secondary grading and Primary EYFS developmental mastery frameworks.",
        }
      ],
      tech: ["Next.js 16 (App Router)", "TypeScript", "Supabase", "PostgreSQL RLS", "IndexedDB", "Paystack", "Turbopack"],
      links: [
        { label: "Landing Platform", href: "https://www.ngsims.com.ng", primary: true },
        { label: "Live Portal (app.ngsims)", href: "https://app.ngsims.com.ng", primary: false },
        { label: "Demo Tenant Instance", href: "https://dapowillis.ngsims.com.ng", primary: false },
      ],
      metrics: [
        { label: "Capacity Target", val: "100–500+ Schools" },
        { label: "Financing Backed", val: "Lotus & Sterling Banks" },
        { label: "Architecture", val: "Zero-Trust RLS" },
      ]
    },
    {
      id: "sonar",
      title: "Sonar",
      badge: "Stage 02 · Developer Tools",
      subtitle: "Privacy-Centric Natural Language Codebase Search Engine",
      pitch: "A fast, offline-first command-line utility for navigating massive codebases using natural semantic queries without sending telemetry to external clouds.",
      deepDive: [
        {
          label: "Zero-Cloud Privacy",
          value: "Runs 100% locally on user machine with zero external network queries, keeping proprietary code secure.",
        },
        {
          label: "TF-IDF Vectorization",
          value: "Custom vector scoring and term frequency heuristics tailored for source code AST tokens and syntax patterns.",
        },
        {
          label: "Ergonomic CLI",
          value: "Instant interactive terminal outputs with color-coded context snippets and line indexing.",
        }
      ],
      tech: ["Python", "TF-IDF Vectorization", "NLP", "CLI"],
      links: [
        { label: "View Source on GitHub", href: "https://github.com/sxmuel-py/sonar", primary: true },
      ],
      metrics: [
        { label: "Network Access", val: "0% Offline" },
        { label: "Indexing Speed", val: "Sub-second" },
        { label: "Telemetry", val: "None" },
      ]
    },
    {
      id: "oculus",
      title: "Oculus",
      badge: "Stage 03 · Applied Machine Perception",
      subtitle: "Local Computer Vision & Automated Content Inspection Utility",
      pitch: "Local-first media moderation toolkit leveraging Haar Cascades and segmented color spaces for sensitive asset protection.",
      deepDive: [
        {
          label: "Edge Execution",
          value: "Performs media filtering on-device without cloud API latency or third-party image leakage risks.",
        },
        {
          label: "Computer Vision Heuristics",
          value: "Optimized skin-tone color space thresholds combined with feature cascades for rapid automated detection.",
        }
      ],
      tech: ["Python", "OpenCV", "Haar Cascade", "Computer Vision"],
      links: [
        { label: "View Source on GitHub", href: "https://github.com/sxmuel-py/oculus", primary: true },
      ],
      metrics: [
        { label: "Mode", val: "Edge / Local" },
        { label: "Engine", val: "OpenCV Core" },
        { label: "Latency", val: "Real-time" },
      ]
    },
    {
      id: "security",
      title: "Security & Penetration Toolkit",
      badge: "Stage 04 · Defensive Systems",
      subtitle: "Offensive Reconnaissance & Multi-Tenant Boundary Auditing Matrix",
      pitch: "A dedicated toolkit of scripts designed to systematically verify that multi-tenant isolation, authorization barriers, and session cookies cannot be bypassed.",
      deepDive: [
        {
          label: "RLS Automated Verification",
          value: "Custom test harnesses simulating malicious tenant requests to ensure PostgreSQL policies reject cross-tenant reads.",
        },
        {
          label: "IDOR & Access Matrix",
          value: "Automated endpoint enumeration testing role escalation and privilege boundaries across REST and RPC surfaces.",
        }
      ],
      tech: ["Python", "Bash", "OSINT", "Network Security", "PostgreSQL Auditing"],
      links: [
        { label: "Explore Pentest Scripts", href: "https://github.com/sxmuel-py/my-pentest-scripts", primary: true },
      ],
      metrics: [
        { label: "Vector", val: "Zero-Trust RBAC" },
        { label: "Audits", val: "Continuous" },
        { label: "Focus", val: "Tenancy Boundaries" },
      ]
    }
  ];

  const current = stages[activeStage];

  return (
    <section id="journey" style={{
      padding: "120px 24px",
      maxWidth: "1200px",
      margin: "0 auto",
      position: "relative",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "56px" }}>
        <div className="apple-badge" style={{ display: "inline-block", marginBottom: "14px" }}>
          Interactive Case Studies
        </div>
        <h2 className="apple-headline" style={{ fontSize: "clamp(34px, 5vw, 64px)", marginBottom: "16px" }}>
          Step inside the architecture.
        </h2>
        <p className="apple-subheadline" style={{ fontSize: "18px", maxWidth: "620px", margin: "0 auto" }}>
          An interactive walkthrough of the products, security frameworks, and developer tools I've engineered.
        </p>

        {/* Apple Segmented Stage Switcher */}
        <div style={{
          display: "inline-flex",
          padding: "6px",
          background: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "999px",
          marginTop: "36px",
          gap: "4px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}>
          {stages.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveStage(idx)}
              className={`journey-tab ${activeStage === idx ? "active" : ""}`}
            >
              <span>{s.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Apple Spatial Card for Active Stage */}
      <div className="apple-glass" style={{
        padding: "clamp(32px, 5vw, 64px)",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Subtle Ambient Radial Highlight */}
        <div style={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: "500px",
          height: "500px",
          background: activeStage === 0
            ? "radial-gradient(circle, rgba(41, 151, 255, 0.15) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(94, 92, 230, 0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Card Header & Badge */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          marginBottom: "28px",
          position: "relative",
          zIndex: 2,
        }}>
          <div className="apple-badge" style={{ color: "#2997ff", borderColor: "rgba(41, 151, 255, 0.3)" }}>
            {current.badge}
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "12px",
            color: "var(--text-secondary)",
            fontFamily: "var(--font-mono)",
          }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#30d158" }} />
            VERIFIED PRODUCTION ARCHITECTURE
          </div>
        </div>

        {/* Title & Pitch */}
        <div style={{ position: "relative", zIndex: 2, marginBottom: "36px" }}>
          <h3 className="apple-headline" style={{ fontSize: "clamp(30px, 4vw, 52px)", marginBottom: "12px" }}>
            {current.title}
          </h3>
          <p style={{ fontSize: "19px", color: "var(--accent-apple)", fontWeight: "500", marginBottom: "16px" }}>
            {current.subtitle}
          </p>
          <p style={{ fontSize: "16.5px", color: "var(--text-secondary)", maxWidth: "880px", lineHeight: "1.65" }}>
            {current.pitch}
          </p>
        </div>

        {/* Metrics Pill Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
          marginBottom: "44px",
          position: "relative",
          zIndex: 2,
        }}>
          {current.metrics.map((m, i) => (
            <div key={i} style={{
              padding: "16px 20px",
              borderRadius: "18px",
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}>
              <div style={{ fontSize: "11px", color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>
                {m.label}
              </div>
              <div style={{ fontSize: "17px", fontWeight: "600", color: "var(--text-primary)" }}>
                {m.val}
              </div>
            </div>
          ))}
        </div>

        {/* Deep Dive Engineering Breakdown */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          marginBottom: "44px",
          position: "relative",
          zIndex: 2,
        }}>
          {current.deepDive.map((item, idx) => (
            <div key={idx} style={{
              padding: "22px",
              borderRadius: "20px",
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.05)",
            }}>
              <div style={{
                fontSize: "14.5px",
                fontWeight: "600",
                color: "#ffffff",
                marginBottom: "8px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}>
                <CheckCircle2 size={16} color="#2997ff" />
                {item.label}
              </div>
              <div style={{ fontSize: "13.5px", color: "var(--text-secondary)", lineHeight: "1.55" }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack + Actions */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "24px",
          paddingTop: "28px",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          position: "relative",
          zIndex: 2,
        }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {current.tech.map((t) => (
              <span key={t} style={{
                padding: "6px 12px",
                borderRadius: "8px",
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                fontSize: "12px",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-mono)",
              }}>
                {t}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            {current.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={link.primary ? "apple-btn-primary" : "apple-btn-secondary"}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveJourney;
