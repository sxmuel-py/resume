import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, GraduationCap, Rocket, Zap, Heart, TrendingUp } from "lucide-react";
import { PurpleBrushUnderline } from "./MagneticButton";

function AnimatedCounter({ target, suffix = "", duration = 1200 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = null;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const BADGES = [
  { label: "Problem Solver", icon: Zap, color: "#fbbf24" },
  { label: "Tech Enthusiast", icon: Heart, color: "#a78bfa" },
  { label: "Always Learning", icon: TrendingUp, color: "#60a5fa" },
];

export default function SpaceAbout() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 14 });
  };

  return (
    <section id="about" className="space-section">
      <div className="space-container">
        <div className="about-grid">
          {/* Left: Interactive Tilting Astronaut Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            style={{ position: "relative", width: "100%", maxWidth: 270 }}
          >
            {/* Handwritten "That's me!" + Crown */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.5 }}
              style={{
                position: "absolute",
                top: -20,
                right: -34,
                zIndex: 20,
                pointerEvents: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              {/* Gold Crown Doodle */}
              <svg width="34" height="24" viewBox="0 0 36 24" fill="none" style={{ transform: "rotate(12deg)", marginBottom: 2 }}>
                <path
                  d="M4 20L7 6L15 13L19 4L24 13L31 7L32 20H4Z"
                  stroke="#FBBF24"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="handwritten"
                style={{
                  fontSize: 22,
                  color: "#e2e8f0",
                  lineHeight: 1.05,
                  textAlign: "center",
                  transform: "rotate(-6deg)",
                }}
              >
                That's
                <br />
                me!
              </span>
              <svg width="38" height="28" viewBox="0 0 40 30" fill="none" style={{ marginTop: 2 }}>
                <path
                  d="M34 4C26 16 16 20 5 20M5 20L12 14M5 20L12 25"
                  stroke="#cbd5e1"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            {/* 3D Tilt Card */}
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{
                perspective: 800,
              }}
            >
              <div
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotate(-3deg)`,
                  transition:
                    tilt.rx === 0 && tilt.ry === 0
                      ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
                      : "transform 0.08s linear",
                  borderRadius: 24,
                  padding: 10,
                  background:
                    "linear-gradient(155deg, rgba(25, 22, 54, 0.9), rgba(11, 10, 26, 0.95))",
                  border: "1px solid rgba(139, 92, 246, 0.32)",
                  boxShadow:
                    "0 24px 55px rgba(0, 0, 0, 0.55), 0 0 36px rgba(124, 58, 237, 0.2)",
                }}
              >
                <img
                  src="/assets/about-astronaut.png"
                  alt="Samuel astronaut portrait giving thumbs up"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    borderRadius: 16,
                    userSelect: "none",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Center: Bio & Personality Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <div className="section-pill">About Me</div>

            <h2
              className="display-heading"
              style={{
                fontSize: "clamp(2rem, 3.4vw, 2.75rem)",
                marginBottom: 20,
              }}
            >
              A curious mind
              <br />
              with{" "}
              <span className="purple-accent-word">
                big plans.
                <PurpleBrushUnderline />
              </span>
            </h2>

            <p
              style={{
                fontSize: 15.5,
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                margin: "0 0 24px",
              }}
            >
              I'm Samuel Olatidoye — a developer, founder of{" "}
              <span style={{ color: "#e2e8f0", fontWeight: 600 }}>
                EnigmaGrid Technologies
              </span>
              , and tech enthusiast who loves shipping useful products, learning
              fast, and pushing limits — whether it's full-stack web apps, voice
              AI, cybersecurity, or financial markets.
            </p>

            {/* Skill / Personality Badges */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <motion.span
                    key={badge.label}
                    whileHover={{ y: -3, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      padding: "8px 14px",
                      borderRadius: 11,
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#e2e8f0",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(139, 92, 246, 0.22)",
                      cursor: "default",
                    }}
                  >
                    <Icon size={14} style={{ color: badge.color }} />
                    <span>{badge.label}</span>
                  </motion.span>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Animated Stats Card + Handwritten Note */}
          <motion.div
            className="about-stats-col"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            style={{ position: "relative" }}
          >
            <div
              className="space-card"
              style={{
                padding: "24px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {/* Stat 1 */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 13,
                    background: "rgba(139, 92, 246, 0.16)",
                    border: "1px solid rgba(139, 92, 246, 0.28)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#a78bfa",
                    flexShrink: 0,
                  }}
                >
                  <Code2 size={20} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 26,
                      fontWeight: 800,
                      color: "#c4b5fd",
                      lineHeight: 1.1,
                    }}
                  >
                    <AnimatedCounter target={4} suffix="+" />
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                    Live Products Shipped
                  </div>
                </div>
              </div>

              {/* Stat 2 */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 13,
                    background: "rgba(139, 92, 246, 0.16)",
                    border: "1px solid rgba(139, 92, 246, 0.28)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#a78bfa",
                    flexShrink: 0,
                  }}
                >
                  <GraduationCap size={20} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 28,
                      fontWeight: 800,
                      color: "#ffffff",
                      lineHeight: 1.05,
                    }}
                  >
                    ∞
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                    Pages of Knowledge{" "}
                    <span style={{ color: "var(--text-muted)" }}>(to still learn)</span>
                  </div>
                </div>
              </div>

              {/* Stat 3 */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 13,
                    background: "rgba(139, 92, 246, 0.16)",
                    border: "1px solid rgba(139, 92, 246, 0.28)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#a78bfa",
                    flexShrink: 0,
                  }}
                >
                  <Rocket size={20} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 26,
                      fontWeight: 800,
                      color: "#c4b5fd",
                      lineHeight: 1.1,
                    }}
                  >
                    <AnimatedCounter target={100} suffix="%" />
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                    Commitment to Craft
                  </div>
                </div>
              </div>
            </div>

            {/* Handwritten Note Below Stats */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="handwritten"
              style={{
                marginTop: 14,
                textAlign: "right",
                fontSize: 21,
                color: "#cbd5e1",
                transform: "rotate(-3deg)",
                paddingRight: 8,
              }}
            >
              Let's build something amazing! ✨
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
