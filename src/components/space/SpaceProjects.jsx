import React, { forwardRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  X,
  CheckCircle2,
  Sparkles,
  HeartPulse,
  TrendingUp,
  ShoppingBag,
  Terminal,
  Bell,
} from "lucide-react";
import { PurpleBrushUnderline } from "./MagneticButton";

const PROJECTS = [
  {
    id: "ngsims",
    shortLogo: "NGS",
    title: "NG SIMS",
    subtitle: "School Information System",
    status: "Live Production",
    accent: "#38bdf8",
    gradient: "linear-gradient(135deg, rgba(14, 165, 233, 0.22) 0%, rgba(15, 23, 42, 0.92) 70%)",
    summary:
      "Multi-tenant Nigerian school operating system with offline-first classroom sync, Clio Voice & Vision AI assistant, Paystack bursary reconciliation, CBT lab kiosks, and QR-verified PDF report cards.",
    highlights: [
      "Dynamic school subdomains (*.ngsims.com.ng) with strict PostgreSQL Row-Level Security",
      "Clio Voice & Vision AI powered by Gemini 2.5 Flash native audio, neural TTS & photo score scanning",
      "Offline-first IndexedDB attendance & CA score sync for unreliable networks",
      "Compulsory-first Naira invoicing, part-payments, and Paystack checkout",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL RLS", "Gemini AI", "Paystack"],
    liveUrl: "https://www.ngsims.com.ng",
    appUrl: "https://app.ngsims.com.ng",
    logoRender: () => (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: "rgba(255, 255, 255, 0.08)",
          border: "1px solid rgba(56, 189, 248, 0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 6,
          overflow: "hidden",
        }}
      >
        <img
          src="/assets/logos/ngsims.png"
          alt="NG SIMS official logo"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    ),
  },
  {
    id: "cis-helpdesk",
    shortLogo: "CIS",
    title: "CIS Help Desk",
    subtitle: "IT Service Management · CIS Lagos",
    status: "Live Production",
    accent: "#06b6d4",
    gradient: "linear-gradient(135deg, rgba(6, 182, 212, 0.24) 0%, rgba(15, 23, 42, 0.92) 70%)",
    summary:
      "Custom internal IT helpdesk & service management platform built for Children's International School Lagos — converting support Gmail threads into structured tickets with AI-assisted triage, duplicate-free reply threading, and real-time operational dashboards.",
    highlights: [
      "Automated Gmail-to-ticket intake with noise/newsletter filtering and thread-aware reply matching",
      "AI-assisted ticket triage & priority classification with deterministic keyword fallback",
      "Role-aware IT technician queues, ticket ownership tracking, internal notes, and live status updates",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "Gmail API", "AI Triage", "Tailwind CSS"],
    liveUrl: "https://cis-support-pro.vercel.app",
    githubUrl: "https://github.com/sxmuel-py/cis-support-pro",
    logoRender: () => (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: "rgba(255, 255, 255, 0.94)",
          border: "1px solid rgba(6, 182, 212, 0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 5,
          overflow: "hidden",
        }}
      >
        <img
          src="/assets/logos/cis-helpdesk.png"
          alt="CIS Help Desk official logo"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    ),
  },
  {
    id: "school-bell",
    shortLogo: "BELL",
    title: "Automated School Bell",
    subtitle: "Timetable & PA Bell Control · CIS",
    status: "School Systems MVP",
    accent: "#f97316",
    gradient: "linear-gradient(135deg, rgba(249, 115, 22, 0.24) 0%, rgba(15, 23, 42, 0.92) 70%)",
    summary:
      "Timetable-driven automated school bell & PA control system designed for Children's International School Lekki — automating period ringing with manual override, pause/emergency-stop controls, local HTML5 audio playback, and full action audit logs.",
    highlights: [
      "Automated bell triggering synced to active school period timetables",
      "Instant manual bell override, pause/resume, and emergency-stop safety controls",
      "Offline-ready local schedule persistence with HTML5 Audio PA playback & event logs",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "HTML5 Audio", "Scheduler"],
    liveUrl: null,
    githubUrl: "https://github.com/sxmuel-py/alarm-sys",
    logoRender: () => (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: "linear-gradient(135deg, #fb923c 0%, #ea580c 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 22px rgba(249, 115, 22, 0.35)",
          color: "#ffffff",
        }}
      >
        <Bell size={22} />
      </div>
    ),
  },
  {
    id: "presencepilot",
    shortLogo: "PP",
    title: "PresencePilot",
    subtitle: "UK Care Visibility",
    status: "SaaS Platform",
    accent: "#60a5fa",
    gradient: "linear-gradient(135deg, rgba(59, 130, 246, 0.24) 0%, rgba(15, 23, 42, 0.92) 70%)",
    summary:
      "Local visibility, digital audit intelligence, and private-pay conversion storefronts engineered for UK care agencies, clinics, and local service businesses.",
    highlights: [
      "Automated digital presence auditing & local search visibility scoring",
      "Verticalized high-conversion landing templates for UK care & clinics",
      "Lead capture & client portal workflows built for fast agency onboarding",
    ],
    tech: ["React", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL"],
    liveUrl: null,
    githubUrl: "https://github.com/sxmuel-py",
    logoRender: () => (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: "rgba(255, 255, 255, 0.92)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 6,
          overflow: "hidden",
        }}
      >
        <img
          src="/assets/logos/presencepilot.png"
          alt="PresencePilot official logo"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    ),
  },
  {
    id: "dmc",
    shortLogo: "DMC",
    title: "DMC",
    subtitle: "Dumb Money Concepts",
    status: "Trading Platform",
    accent: "#f59e0b",
    gradient: "linear-gradient(135deg, rgba(245, 158, 11, 0.22) 0%, rgba(15, 23, 42, 0.92) 70%)",
    summary:
      "A modern trading education and market-structure brand breaking down liquidity, risk management, and disciplined execution without retail hype.",
    highlights: [
      "Clean, dark-mode market analytics & structured learning modules",
      "Brand identity, responsive web experience, and community onboarding",
      "Built for speed and mobile-first readability for active traders",
    ],
    tech: ["React", "Tailwind CSS", "Vite", "Framer Motion"],
    liveUrl: null,
    githubUrl: "https://github.com/sxmuel-py",
    logoRender: () => (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: "rgba(15, 23, 42, 0.9)",
          border: "1px solid rgba(251, 191, 36, 0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 5,
          overflow: "hidden",
        }}
      >
        <img
          src="/assets/logos/dmc.png"
          alt="DMC Dumb Money Concepts official logo"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    ),
  },
  {
    id: "bookies-nightmare",
    shortLogo: "BN",
    title: "Bookie's Nightmare",
    subtitle: "Quantitative Sports Analytics",
    status: "Quant Engine",
    accent: "#10b981",
    gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.24) 0%, rgba(15, 23, 42, 0.92) 70%)",
    summary:
      "Statistical football probability and value-modeling engine built on Dixon-Coles bivariate Poisson models, automated historical backtesting, live ESPN/API-Football ingestion, and Kelly-criterion edge optimization.",
    highlights: [
      "Custom Python Dixon-Coles statistical engine & rolling historical backtester",
      "Live match data pipelines via API-Football & ESPN with precomputed daily slates",
      "Expected-value (EV) edge detector & bankroll optimizer with Next.js dashboard",
    ],
    tech: ["Python", "Dixon-Coles", "Next.js", "TypeScript", "API-Football", "Data Science"],
    liveUrl: null,
    githubUrl: "https://github.com/sxmuel-py",
    logoRender: () => (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: "rgba(15, 23, 42, 0.9)",
          border: "1px solid rgba(16, 185, 129, 0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 4,
          overflow: "hidden",
        }}
      >
        <img
          src="/assets/logos/bookies-nightmare.png"
          alt="Bookie's Nightmare official logo"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    ),
  },
  {
    id: "ordercraft",
    shortLogo: "OC",
    title: "OrderCraft",
    subtitle: "WhatsApp Ordering Apps",
    status: "Live Production",
    accent: "#a78bfa",
    gradient: "linear-gradient(135deg, rgba(139, 92, 246, 0.26) 0%, rgba(15, 23, 42, 0.92) 70%)",
    summary:
      "Zero-commission branded mobile ordering apps for Lagos food brands and restaurants — turning messy WhatsApp DMs into structured 1-tap menu checkouts.",
    highlights: [
      "Custom branded storefronts per vendor with dynamic slug routing",
      "Instant structured WhatsApp cart dispatch with zero delivery-app commission",
      "Built-in mobile outreach launchpad & vendor management backend",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "WhatsApp API"],
    liveUrl: "https://ordercraft-five.vercel.app",
    githubUrl: "https://github.com/sxmuel-py",
    logoRender: () => (
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 22px rgba(139, 92, 246, 0.35)",
          color: "#ffffff",
        }}
      >
        <ShoppingBag size={21} />
      </div>
    ),
  },
  {
    id: "sonar",
    shortLogo: "SNR",
    title: "Sonar",
    subtitle: "Offline NLP Code Search",
    status: "Open Source CLI",
    accent: "#34d399",
    gradient: "linear-gradient(135deg, rgba(52, 211, 153, 0.2) 0%, rgba(15, 23, 42, 0.92) 70%)",
    summary:
      "Privacy-first Python CLI for natural-language codebase search using local TF-IDF vectorization — zero cloud APIs, zero telemetry.",
    highlights: [
      "Instant offline semantic ranking across large local codebases",
      "Custom TF-IDF tokenizer tuned for code identifiers & comments",
      "Lightweight single-command CLI built for developer speed",
    ],
    tech: ["Python", "NLP", "TF-IDF", "CLI"],
    liveUrl: null,
    githubUrl: "https://github.com/sxmuel-py/sonar",
    logoRender: () => (
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          background: "linear-gradient(135deg, #34d399 0%, #059669 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#060613",
        }}
      >
        <Terminal size={21} />
      </div>
    ),
  },
];

const ProjectCard = forwardRef(function ProjectCard({ project, onOpen }, ref) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 9, ry: x * 9 });
  };

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.32 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      style={{
        perspective: 900,
        cursor: "pointer",
      }}
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.rx || tilt.ry ? -5 : 0}px)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease"
              : "transform 0.08s linear, border-color 0.25s ease",
          height: "100%",
          borderRadius: 20,
          padding: 22,
          background: project.gradient,
          border: "1px solid rgba(139, 92, 246, 0.24)",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.45)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: 228,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative diagonal light sheen */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: -40,
            right: -30,
            width: 130,
            height: 180,
            background: "linear-gradient(135deg, rgba(255,255,255,0.08), transparent)",
            transform: "rotate(24deg)",
            pointerEvents: "none",
          }}
        />

        <div>
          {/* Top Brand + Status */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              marginBottom: 20,
            }}
          >
            {project.logoRender()}
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                padding: "4px 9px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#cbd5e1",
              }}
            >
              {project.status}
            </span>
          </div>

          {/* Title & Subtitle */}
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              fontWeight: 700,
              color: "#ffffff",
              margin: "0 0 4px",
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              fontSize: 13.5,
              color: "var(--text-secondary)",
              margin: "0 0 18px",
            }}
          >
            {project.subtitle}
          </p>
        </div>

        {/* Footer Action */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13.5,
            fontWeight: 600,
            color: "#a78bfa",
          }}
        >
          <span style={{ borderBottom: "1px solid rgba(167, 139, 250, 0.45)", paddingBottom: 1 }}>
            View Project
          </span>
          <ArrowRight size={14} />
        </div>
      </div>
    </motion.div>
  );
});

export default function SpaceProjects() {
  const [startIndex, setStartIndex] = useState(0);
  const [activeModal, setActiveModal] = useState(null);

  const visibleCount = 3;
  const maxStart = Math.max(0, PROJECTS.length - visibleCount);

  const prev = () => setStartIndex((i) => (i <= 0 ? maxStart : i - 1));
  const next = () => setStartIndex((i) => (i >= maxStart ? 0 : i + 1));

  const visibleProjects = PROJECTS.slice(startIndex, startIndex + visibleCount);

  return (
    <section id="projects" className="space-section">
      <div className="space-container">
        {/* Top Row Controls */}
        <div className="projects-layout">
          {/* Left Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <div className="section-pill">
              <Sparkles size={13} />
              <span>My Projects</span>
            </div>

            <h2
              className="display-heading"
              style={{
                fontSize: "clamp(1.95rem, 3.2vw, 2.55rem)",
                marginBottom: 14,
              }}
            >
              A few things
              <br />
              I've{" "}
              <span className="purple-accent-word">
                built.
                <PurpleBrushUnderline />
              </span>
            </h2>

            <p
              style={{
                fontSize: 14.5,
                color: "var(--text-secondary)",
                margin: "0 0 22px",
                lineHeight: 1.65,
              }}
            >
              Real projects. Real solutions. Built with passion. Click any card
              for the full breakdown.
            </p>

            {/* Carousel Controls */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous projects"
                className="social-icon-btn"
                style={{ cursor: "pointer" }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next projects"
                className="social-icon-btn"
                style={{ cursor: "pointer" }}
              >
                <ChevronRight size={18} />
              </button>
              <span style={{ fontSize: 12.5, color: "var(--text-muted)", marginLeft: 4 }}>
                {startIndex + 1}–{Math.min(startIndex + visibleCount, PROJECTS.length)} of{" "}
                {PROJECTS.length}
              </span>
            </div>
          </motion.div>

          {/* Right Cards Grid */}
          <div className="projects-cards-grid">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={setActiveModal}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Interactive Detailed Project Modal (Portal above navbar) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveModal(null)}
                role="dialog"
                aria-modal="true"
                aria-label={`${activeModal.title} details`}
                style={{
                  position: "fixed",
                  inset: 0,
                  zIndex: 9999,
                  background: "rgba(4, 4, 14, 0.82)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 20,
                }}
              >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 620,
                maxHeight: "90vh",
                overflowY: "auto",
                borderRadius: 24,
                padding: "28px 28px 26px",
                background:
                  "linear-gradient(160deg, #13112b 0%, #090817 100%)",
                border: "1px solid rgba(167, 139, 250, 0.38)",
                boxShadow:
                  "0 30px 80px rgba(0, 0, 0, 0.75), 0 0 50px rgba(124, 58, 237, 0.24)",
                position: "relative",
              }}
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                style={{
                  position: "absolute",
                  top: 20,
                  right: 20,
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#cbd5e1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                {activeModal.logoRender()}
                <div>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: "#c4b5fd",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {activeModal.status}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 26,
                      fontWeight: 800,
                      color: "#ffffff",
                      margin: 0,
                    }}
                  >
                    {activeModal.title}
                  </h3>
                </div>
              </div>

              <p
                style={{
                  fontSize: 15,
                  color: "#cbd5e1",
                  lineHeight: 1.7,
                  margin: "0 0 20px",
                }}
              >
                {activeModal.summary}
              </p>

              {/* Key Highlights */}
              <div style={{ marginBottom: 22 }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#a78bfa",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: 10,
                  }}
                >
                  Key Engineering Highlights
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {activeModal.highlights.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 9,
                        fontSize: 13.5,
                        color: "var(--text-secondary)",
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        style={{ color: "#a78bfa", flexShrink: 0, marginTop: 2 }}
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                {activeModal.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      padding: "5px 11px",
                      borderRadius: 8,
                      background: "rgba(139, 92, 246, 0.14)",
                      border: "1px solid rgba(139, 92, 246, 0.28)",
                      color: "#ddd6fe",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Modal Links */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {activeModal.liveUrl && (
                  <a
                    href={activeModal.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-space-primary"
                    style={{ padding: "11px 20px", fontSize: 13.5 }}
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink size={15} />
                  </a>
                )}
                {activeModal.appUrl && (
                  <a
                    href={activeModal.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-space-ghost"
                    style={{ padding: "11px 20px", fontSize: 13.5 }}
                  >
                    <span>Open App Portal</span>
                    <ExternalLink size={15} />
                  </a>
                )}
                {activeModal.githubUrl && (
                  <a
                    href={activeModal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-space-ghost"
                    style={{ padding: "11px 20px", fontSize: 13.5 }}
                  >
                    <Github size={15} />
                    <span>View GitHub</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
