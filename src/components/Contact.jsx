import React from 'react';
import { Mail, Github, Linkedin, FileText, ArrowUpRight, MessageSquare, Sparkles } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" style={{
      padding: "150px 8vw 120px",
      maxWidth: "1100px",
      margin: "0 auto",
      textAlign: "center",
      position: "relative",
    }}>
      <div className="stag r" style={{ justifyContent: "center" }}>
        Direct Transmission
      </div>

      <h2 className="sh r" style={{ marginBottom: "22px" }}>
        Let's engineer something<br />
        <em>resilient together.</em>
      </h2>

      <p className="r" style={{
        fontSize: "18px",
        color: "rgba(226, 232, 240, 0.75)",
        maxWidth: "620px",
        margin: "0 auto 48px",
        lineHeight: "1.65",
      }}>
        Whether you are seeking advice on multi-tenant SaaS architecture, looking for security audits and penetration testing, or exploring creative development.
      </p>

      {/* Main Mailto Box */}
      <div className="r glass-panel" style={{
        padding: "48px 32px",
        marginBottom: "48px",
        border: "1px solid rgba(56, 189, 248, 0.25)",
        background: "linear-gradient(145deg, rgba(14, 19, 36, 0.85) 0%, rgba(8, 11, 20, 0.95) 100%)",
        boxShadow: "0 20px 50px -10px rgba(0, 0, 0, 0.8), 0 0 30px -10px rgba(56, 189, 248, 0.2)",
      }}>
        <div style={{
          fontSize: "12px",
          fontFamily: "var(--font-mono)",
          color: "#38bdf8",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          marginBottom: "14px",
        }}>
          // PRIMARY CONTACT ENDPOINT
        </div>

        <a
          href="mailto:contact@samuelolatidoye.space"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(22px, 4.5vw, 38px)",
            fontWeight: "800",
            color: "#ffffff",
            textDecoration: "none",
            letterSpacing: "-0.02em",
            wordBreak: "break-all",
            display: "inline-block",
            transition: "color 0.2s ease",
          }}
          onMouseOver={(e) => e.target.style.color = "#38bdf8"}
          onMouseOut={(e) => e.target.style.color = "#ffffff"}
        >
          contact@samuelolatidoye.space
        </a>

        <div style={{
          marginTop: "16px",
          fontSize: "13.5px",
          color: "var(--text-muted)",
          display: "flex",
          justifyContent: "center",
          gap: "8px",
        }}>
          <span>Backup:</span>
          <a
            href="mailto:ixsamuel19@gmail.com"
            style={{ color: "#38bdf8", textDecoration: "none" }}
          >
            ixsamuel19@gmail.com
          </a>
        </div>
      </div>

      {/* Social / Link Strip */}
      <div className="r" style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "16px",
        justifyContent: "center",
      }}>
        <a
          href="https://www.linkedin.com/in/samuel-olatidoye-880279300/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <Linkedin size={18} color="#38bdf8" />
          <span>LinkedIn Profile</span>
          <ArrowUpRight size={14} />
        </a>

        <a
          href="https://github.com/sxmuel-py"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <Github size={18} />
          <span>GitHub Codebases</span>
          <ArrowUpRight size={14} />
        </a>

        <a
          href="https://www.ngsims.com.ng"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <Sparkles size={18} color="#34d399" />
          <span>NG SIMS Platform</span>
          <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
};

export default Contact;
