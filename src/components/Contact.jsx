import React from "react";
import { Mail, Github, Linkedin, ArrowUpRight, Sparkles } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" style={{
      padding: "120px 24px 100px",
      maxWidth: "900px",
      margin: "0 auto",
      textAlign: "center",
      position: "relative",
    }}>
      <div className="apple-badge" style={{ display: "inline-block", marginBottom: "14px" }}>
        Direct Transmission
      </div>

      <h2 className="apple-headline" style={{ fontSize: "clamp(34px, 5vw, 64px)", marginBottom: "16px" }}>
        Let's build something exceptional.
      </h2>

      <p className="apple-subheadline" style={{ fontSize: "18px", maxWidth: "580px", margin: "0 auto 48px" }}>
        Available for multi-tenant SaaS architecture consultations, security audits, and high-stakes systems engineering.
      </p>

      {/* Main Mailto Box */}
      <div className="apple-glass" style={{
        padding: "48px 32px",
        marginBottom: "40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}>
        <div style={{
          fontSize: "12px",
          fontFamily: "var(--font-mono)",
          color: "var(--accent-apple)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: "12px",
        }}>
          Direct Endpoint
        </div>

        <a
          href="mailto:hello@samuelolatidoye.space"
          style={{
            fontSize: "clamp(22px, 4vw, 36px)",
            fontWeight: "700",
            color: "#ffffff",
            textDecoration: "none",
            letterSpacing: "-0.02em",
            wordBreak: "break-all",
            transition: "color 0.2s ease",
          }}
          onMouseOver={(e) => e.target.style.color = "#2997ff"}
          onMouseOut={(e) => e.target.style.color = "#ffffff"}
        >
          contact@samuelolatidoye.space
        </a>

        <div style={{
          marginTop: "14px",
          fontSize: "13px",
          color: "var(--text-secondary)",
          display: "flex",
          gap: "8px",
        }}>
          <span>Secondary:</span>
          <a href="mailto:hello@samuelolatidoye.space" style={{ color: "var(--accent-apple)", textDecoration: "none" }}>
            hello@samuelolatidoye.space
          </a>
        </div>
      </div>

      {/* Social Strip */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "14px",
        justifyContent: "center",
      }}>
        <a
          href="https://www.linkedin.com/in/samuel-olatidoye-880279300/"
          target="_blank"
          rel="noopener noreferrer"
          className="apple-btn-secondary"
        >
          <Linkedin size={16} />
          <span>LinkedIn</span>
          <ArrowUpRight size={14} style={{ opacity: 0.6 }} />
        </a>

        <a
          href="https://github.com/sxmuel-py"
          target="_blank"
          rel="noopener noreferrer"
          className="apple-btn-secondary"
        >
          <Github size={16} />
          <span>GitHub</span>
          <ArrowUpRight size={14} style={{ opacity: 0.6 }} />
        </a>

        <a
          href="https://www.ngsims.com.ng"
          target="_blank"
          rel="noopener noreferrer"
          className="apple-btn-secondary"
        >
          <Sparkles size={16} color="#30d158" />
          <span>NG SIMS</span>
          <ArrowUpRight size={14} style={{ opacity: 0.6 }} />
        </a>
      </div>
    </section>
  );
};

export default Contact;
