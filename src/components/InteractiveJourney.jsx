import React, { useState } from "react";
import { ArrowUpRight, Github, ExternalLink, ShieldCheck, Database, Layers, Sparkles, Terminal, Cpu, Lock, CheckCircle2, ChevronRight, Activity, Clock } from "lucide-react";

/**
 * Apple-grade Interactive Journey & Experience System.
 * Clean, balanced walk-through covering NG SIMS, Presence Pilot, Sonar, Oculus, and Security Scripts.
 */
const InteractiveJourney = () => {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      id: "ngsims",
      title: "NG SIMS",
      badge: "Stage 01 · Flagship SaaS",
      subtitle: "Multi-Tenant School Information Management Operating System",
      pitch: "A comprehensive institutional management platform built for modern educational workflows: subdomain-isolated multi-tenancy, offline attendance & grading sync, and automated billing reconciliations.",
      deepDive: [
        {
          label: "Multi-Tenant Partitioning",
          value: "Subdomain-per-school architecture backed by PostgreSQL Row-Level Security (RLS) across 29 tables to guarantee strict tenant isolation.",
        },
        {
          label: "Offline-First Synchronization",
          value: "Client-side IndexedDB mutation queues buffer academic grades and daily attendance during network downtime, auto-syncing upon reconnection.",
        },
        {
          label: "Financial Settlement Rails",
          value: "Direct Paystack integration supporting automated school fee payment splitting, parent receipts, and automated transaction verification.",
        },
        {
          label: "Curriculum & Grade Engines",
          value: "Custom dynamic computation engines for WAEC/NECO secondary scale and Primary developmental mastery criteria.",
        }
      ],
      tech: ["Next.js 16 (App Router)", "TypeScript", "Supabase", "PostgreSQL RLS", "IndexedDB", "Paystack"],
      links: [
        { label: "Landing Platform", href: "https://www.ngsims.com.ng", primary: true },
        { label: "Live Portal (app.ngsims)", href: "https://app.ngsims.com.ng", primary: false },
        { label: "Demo Tenant Instance", href: "https://dapowillis.ngsims.com.ng", primary: false },
      ],
      metrics: [
        { label: "Architecture", val: "Subdomain RLS" },
        { label: "Resiliency", val: "Offline IndexedDB" },
        { label: "Billing", val: "Paystack Integrated" },
      ]
    },
    {
      id: "presence-pilot",
      title: "Presence Pilot",
      badge: "Stage 02 · Presence Intelligence",
      subtitle: "Automated Attendance Verification & Institutional Check-in Platform",
      pitch: "A dedicated attendance and activity tracking platform designed for rapid daily check-ins, automated alerts, and detailed student presence analytics.",
      deepDive: [
        {
          label: "Real-Time Check-In Tracking",
          value: "Streamlined operational flows for fast attendance logging across classrooms, preventing bottlenecks during morning rush periods.",
        },
        {
          label: "Verification & Audit Trails",
          value: "Immutable timestamps and activity records providing reliable attendance analytics for administrators and parents.",
        },
        {
          label: "Automated Notification Pipeline",
          value: "Triggers instant alerts and attendance summary digests for guardians and institutional leadership.",
        }
      ],
      tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "REST APIs"],
      links: [
        { label: "Explore Platform Details", href: "#contact", primary: true },
      ],
      metrics: [
        { label: "Focus", val: "Attendance Automation" },
        { label: "Audit Accuracy", val: "100% Timestamped" },
        { label: "Status", val: "Active Development" },
      ]
    },
    {
      id: "sonar",
      title: "Sonar",
      badge: "Stage 03 · Developer Tools",
      subtitle: "Privacy-Centric Natural Language Codebase Search CLI",
      pitch: "A fast, offline command-line tool for semantic exploration across massive codebases without sending source code to external servers.",
      deepDive: [
        {
          label: "100% Local & Private",
          value: "Runs entirely on-device with zero telemetry or network calls, keeping proprietary source code secure.",
        },
        {
          label: "TF-IDF Vectorization",
          value: "Custom ranking algorithms scoring keyword proximity and syntax semantics across directories.",
        }
      ],
      tech: ["Python", "TF-IDF Vectorization", "NLP", "CLI"],
      links: [
        { label: "View Source on GitHub", href: "https://github.com/sxmuel-py/sonar", primary: true },
      ],
      metrics: [
        { label: "Network", val: "0% Offline" },
        { label: "Search Mode", val: "Semantic / TF-IDF" },
        { label: "Telemetry", val: "None" },
      ]
    },
    {
      id: "oculus",
      title: "Oculus",
      badge: "Stage 04 · Computer Vision",
      subtitle: "Edge Content Inspection & Moderation Utility",
      pitch: "A local-first computer vision utility utilizing Haar Cascades and segmented color spaces for sensitive asset inspection.",
      deepDive: [
        {
          label: "Local-First Analysis",
          value: "Executes media scanning directly on the client machine with zero cloud vision API dependencies.",
        },
        {
          label: "Feature Segmentation",
          value: "Combines localized skin-tone thresholds and Haar feature classification for quick heuristics.",
        }
      ],
      tech: ["Python", "OpenCV", "Haar Cascades", "Computer Vision"],
      links: [
        { label: "View Source on GitHub", href: "https://github.com/sxmuel-py/oculus", primary: true },
      ],
      metrics: [
        { label: "Processing", val: "Local Device" },
        { label: "Engine", val: "OpenCV" },
        { label: "Cloud Dependency", val: "Zero" },
      ]
    },
    {
      id: "security",
      title: "Security & Penetration Toolkit",
      badge: "Stage 05 · Defensive Systems",
      subtitle: "Reconnaissance & Authorization Boundary Auditing Scripts",
      pitch: "A practical suite of automated scripts for validating authorization boundaries, IDOR vulnerabilities, and RLS policies.",
      deepDive: [
        {
          label: "Boundary Verification",
          value: "Simulates tenant switching and privileged queries to verify that database-level policies hold under stress.",
        },
        {
          label: "Access Control Audits",
          value: "Tests REST endpoints and cookie sessions for proper role enforcement and tampering defenses.",
        }
      ],
      tech: ["Python", "Bash", "OSINT", "Network Security", "PostgreSQL Auditing"],
      links: [
        { label: "Explore Pentest Scripts", href: "https://github.com/sxmuel-py/my-pentest-scripts", primary: true },
      ],
      metrics: [
        { label: "Audits", val: "RLS & RBAC" },
        { label: "Scope", val: "Access Boundaries" },
        { label: "Tooling", val: "Python + Bash" },
      ]
    }
  ];

  const current = stages[activeStage];

  return (
    <section id="journey" style={{
      padding: "100px 24px",
      maxWidth: "1200px",
      margin: "0 auto",
      position: "relative",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <div className="apple-badge" style={{ display: "inline-block", marginBottom: "14px" }}>
          Selected Projects
        </div>
        <h2 className="apple-headline" style={{ fontSize: "clamp(32px, 5vw, 56px)", marginBottom: "14px" }}>
          Interactive project walkthrough.
        </h2>
        <p className="apple-subheadline" style={{ fontSize: "17px", maxWidth: "620px", margin: "0 auto" }}>
          Explore the systems, developer tools, and architectures I've built.
        </p>

        {/* Stage Selector Tabs */}
        <div style={{
          display: "inline-flex",
          padding: "6px",
          background: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "999px",
          marginTop: "32px",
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

      {/* Main Glass Card */}
      <div className="apple-glass" style={{
        padding: "clamp(28px, 5vw, 56px)",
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
            ? "radial-gradient(circle, rgba(41, 151, 255, 0.12) 0%, transparent 70%)"
            : activeStage === 1
            ? "radial-gradient(circle, rgba(48, 209, 88, 0.12) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(94, 92, 230, 0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Card Header & Badge */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          marginBottom: "24px",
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
            ACTIVE DEPLOYMENT / CODEBASE
          </div>
        </div>

        {/* Title & Pitch */}
        <div style={{ position: "relative", zIndex: 2, marginBottom: "32px" }}>
          <h3 className="apple-headline" style={{ fontSize: "clamp(28px, 4vw, 46px)", marginBottom: "10px" }}>
            {current.title}
          </h3>
          <p style={{ fontSize: "18px", color: "var(--accent-apple)", fontWeight: "500", marginBottom: "14px" }}>
            {current.subtitle}
          </p>
          <p style={{ fontSize: "16px", color: "var(--text-secondary)", maxWidth: "860px", lineHeight: "1.6" }}>
            {current.pitch}
          </p>
        </div>

        {/* Metrics Pill Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "14px",
          marginBottom: "38px",
          position: "relative",
          zIndex: 2,
        }}>
          {current.metrics.map((m, i) => (
            <div key={i} style={{
              padding: "14px 18px",
              borderRadius: "16px",
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}>
              <div style={{ fontSize: "11px", color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>
                {m.label}
              </div>
              <div style={{ fontSize: "16px", fontWeight: "600", color: "var(--text-primary)" }}>
                {m.val}
              </div>
            </div>
          ))}
        </div>

        {/* Deep Dive Breakdown */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "18px",
          marginBottom: "38px",
          position: "relative",
          zIndex: 2,
        }}>
          {current.deepDive.map((item, idx) => (
            <div key={idx} style={{
              padding: "20px",
              borderRadius: "18px",
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.05)",
            }}>
              <div style={{
                fontSize: "14px",
                fontWeight: "600",
                color: "#ffffff",
                marginBottom: "6px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}>
                <CheckCircle2 size={15} color="#2997ff" />
                {item.label}
              </div>
              <div style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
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
          gap: "20px",
          paddingTop: "24px",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          position: "relative",
          zIndex: 2,
        }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {current.tech.map((t) => (
              <span key={t} style={{
                padding: "5px 10px",
                borderRadius: "8px",
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                fontSize: "11.5px",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-mono)",
              }}>
                {t}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {current.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={link.primary ? "apple-btn-primary" : "apple-btn-secondary"}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveJourney;
