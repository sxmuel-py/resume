import React from 'react';
import { Mail, Github, Linkedin, FileText, ArrowUpRight, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" style={{
      padding: "140px 8vw 100px",
      maxWidth: "1100px",
      margin: "0 auto",
      textAlign: "center",
    }}>
      <div className="stag r" style={{ justifyContent: "center" }}>
        Direct Communication
      </div>

      <h2 className="sh r" style={{ marginBottom: "20px" }}>
        Let's build something<br />
        <em>resilient together.</em>
      </h2>

      <p className="r" style={{
        fontSize: "18px",
        color: "var(--text-muted)",
        maxWidth: "620px",
        margin: "0 auto 48px",
        lineHeight: "1.65",
      }}>
        Whether you are seeking advice on multi-tenant SaaS architecture, looking for security audits, or discussing technical collaboration.
      </p>

      {/* Main Mailto Box */}
      <div className="r" style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-strong)",
        borderRadius: "24px",
        padding: "48px 32px",
        marginBottom: "48px",
        boxShadow: "var(--shadow-md)",
      }}>
        <div style={{
          fontSize: "13px",
          fontFamily: "var(--font-mono)",
          color: "var(--text-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          marginBottom: "12px",
        }}>
          PRIMARY CONTACT EMAIL
        </div>

        <a
          href="mailto:contact@samuelolatidoye.space"
          style={{
            fontSize: "clamp(22px, 4vw, 36px)",
            fontWeight: "800",
            color: "var(--accent)",
            textDecoration: "none",
            letterSpacing: "-0.02em",
            wordBreak: "break-all",
          }}
        >
          contact@samuelolatidoye.space
        </a>
      </div>

      {/* Social / Link Strip */}
      <div className="r" style={{
        display: "flex",
        gap: "16px",
        justifyContent: "center",
        flexWrap: "wrap",
      }}>
        <a
          href="https://github.com/sxmuel-py"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-a btn-fill"
        >
          <Github size={16} /> GitHub ↗
        </a>
        <a
          href="https://www.linkedin.com/in/samuel-olatidoye-880279300/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-a btn-fill"
        >
          <Linkedin size={16} /> LinkedIn ↗
        </a>
        <a
          href="/Samuel_Olatidoye_CV.docx"
          download="Samuel_Olatidoye_CV.docx"
          className="btn-a btn-ghost"
        >
          <FileText size={16} /> Download CV (DOCX)
        </a>
      </div>

      {/* Footer Copyright */}
      <div style={{
        marginTop: "100px",
        paddingTop: "32px",
        borderTop: "1px solid var(--border)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px",
        fontSize: "13px",
        color: "var(--text-muted)",
      }}>
        <div>
          © {new Date().getFullYear()} Samuel Olatidoye. All rights reserved.
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <span>Lagos, Nigeria</span>
          <span>•</span>
          <span>Founder at NG SIMS</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
