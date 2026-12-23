import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  MessageCircle,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const EMAIL = "hello@samuelolatidoye.space";

export default function SpaceContact() {
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, "_blank");
  };

  return (
    <section id="contact" className="space-section" style={{ paddingBottom: 72 }}>
      <div className="space-container">
        <div className="contact-grid">
          {/* Left: Gently Floating Beanbag Astronaut */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div className="animate-float-gentle" style={{ width: "100%", maxWidth: 440 }}>
              <img
                src="/assets/contact-astronaut.png"
                alt="Astronaut chilling on purple beanbag asking Got a project, business idea, or just want to say hi?"
                className="space-blend-contact"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              />
            </div>
          </motion.div>

          {/* Right: Interactive Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="space-card"
            style={{ padding: "30px 28px" }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(255px, 1fr))",
                gap: 24,
                alignItems: "center",
              }}
            >
              {/* Left side of card */}
              <div>
                <div className="section-pill" style={{ marginBottom: 14 }}>
                  Get In Touch
                </div>
                <h2
                  className="display-heading"
                  style={{
                    fontSize: "clamp(1.75rem, 2.8vw, 2.25rem)",
                    marginBottom: 12,
                  }}
                >
                  Let's work{" "}
                  <span style={{ color: "#a78bfa" }}>together!</span>
                </h2>
                <p
                  style={{
                    fontSize: 14.5,
                    color: "var(--text-secondary)",
                    margin: "0 0 22px",
                    lineHeight: 1.65,
                  }}
                >
                  Feel free to reach out — I'm always open to new
                  opportunities, SaaS collaborations, and cool ideas.
                </p>

                <MagneticButton
                  as="button"
                  type="button"
                  onClick={() => {
                    setShowForm((v) => !v);
                    setSubmitted(false);
                  }}
                  className="btn-space-primary"
                  style={{ padding: "12px 22px", fontSize: 14 }}
                >
                  <span>{showForm ? "Hide Message Form" : "Send a Message"}</span>
                  <ArrowRight size={15} />
                </MagneticButton>
              </div>

              {/* Right side of card: Direct Links + 1-Click Copy Email */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Copy Email Button */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: "11px 14px",
                    borderRadius: 14,
                    background: "rgba(255, 255, 255, 0.04)",
                    border: copied
                      ? "1px solid rgba(52, 211, 153, 0.55)"
                      : "1px solid rgba(139, 92, 246, 0.22)",
                    color: "#f8fafc",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.2s ease",
                  }}
                  title="Click to copy email address"
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 10,
                        background: "rgba(139, 92, 246, 0.18)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#c4b5fd",
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={16} />
                    </span>
                    <span
                      style={{
                        fontSize: 13.5,
                        fontWeight: 500,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {EMAIL}
                    </span>
                  </div>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: copied ? "#34d399" : "#a1a1c2",
                      flexShrink: 0,
                    }}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy"}
                  </span>
                </button>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/samuel-olatidoye-880279300/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "11px 14px",
                    borderRadius: 14,
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(139, 92, 246, 0.22)",
                    color: "#e2e8f0",
                    textDecoration: "none",
                    fontSize: 13.5,
                    fontWeight: 500,
                    transition: "border-color 0.2s ease, background 0.2s ease",
                  }}
                >
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: "rgba(139, 92, 246, 0.18)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#c4b5fd",
                      flexShrink: 0,
                    }}
                  >
                    <Linkedin size={16} />
                  </span>
                  <span style={{ fontSize: 13.5, fontWeight: 500, whiteSpace: "nowrap" }}>
                    LinkedIn · Samuel Olatidoye
                  </span>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/sxmuel-py"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "11px 14px",
                    borderRadius: 14,
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(139, 92, 246, 0.22)",
                    color: "#e2e8f0",
                    textDecoration: "none",
                    fontSize: 13.5,
                    fontWeight: 500,
                  }}
                >
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: "rgba(139, 92, 246, 0.18)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#c4b5fd",
                      flexShrink: 0,
                    }}
                  >
                    <Github size={16} />
                  </span>
                  <span>github.com/sxmuel-py</span>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/2349133078818?text=Hi%20Samuel%2C%20I%20just%20checked%20out%20your%20portfolio!"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "11px 14px",
                    borderRadius: 14,
                    background: "rgba(34, 197, 94, 0.08)",
                    border: "1px solid rgba(34, 197, 94, 0.28)",
                    color: "#e2e8f0",
                    textDecoration: "none",
                    fontSize: 13.5,
                    fontWeight: 500,
                  }}
                >
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: "rgba(34, 197, 94, 0.18)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#4ade80",
                      flexShrink: 0,
                    }}
                  >
                    <MessageCircle size={16} />
                  </span>
                  <span style={{ whiteSpace: "nowrap" }}>+234 913 307 8818 (WhatsApp)</span>
                </a>
              </div>
            </div>

            {/* Expandable Interactive Contact Form */}
            <AnimatePresence>
              {showForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.26 }}
                  style={{ overflow: "hidden" }}
                >
                  <div
                    style={{
                      marginTop: 24,
                      paddingTop: 22,
                      borderTop: "1px solid rgba(139, 92, 246, 0.2)",
                    }}
                  >
                    {submitted ? (
                      <motion.div
                        initial={{ scale: 0.94, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        style={{
                          padding: "20px",
                          borderRadius: 16,
                          background: "rgba(34, 197, 94, 0.12)",
                          border: "1px solid rgba(34, 197, 94, 0.35)",
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                        }}
                      >
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            background: "rgba(34, 197, 94, 0.22)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#4ade80",
                            flexShrink: 0,
                          }}
                        >
                          <Check size={20} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: "#ffffff", fontSize: 15 }}>
                            Message ready to send! 🚀
                          </div>
                          <div style={{ fontSize: 13.5, color: "#cbd5e1" }}>
                            Your email client opened with the draft to{" "}
                            <strong>{EMAIL}</strong> — or ping me directly on WhatsApp.
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <form
                        onSubmit={handleSubmit}
                        style={{ display: "grid", gap: 12 }}
                      >
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                            gap: 12,
                          }}
                        >
                          <input
                            type="text"
                            required
                            placeholder="Your name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            style={{
                              padding: "12px 14px",
                              borderRadius: 12,
                              background: "rgba(255,255,255,0.04)",
                              border: "1px solid rgba(139, 92, 246, 0.25)",
                              color: "#ffffff",
                              fontSize: 14,
                              outline: "none",
                            }}
                          />
                          <input
                            type="email"
                            placeholder="Your email (optional)"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            style={{
                              padding: "12px 14px",
                              borderRadius: 12,
                              background: "rgba(255,255,255,0.04)",
                              border: "1px solid rgba(139, 92, 246, 0.25)",
                              color: "#ffffff",
                              fontSize: 14,
                              outline: "none",
                            }}
                          />
                        </div>
                        <textarea
                          required
                          rows={3}
                          placeholder="Tell me about your project, idea, or role..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          style={{
                            padding: "12px 14px",
                            borderRadius: 12,
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(139, 92, 246, 0.25)",
                            color: "#ffffff",
                            fontSize: 14,
                            outline: "none",
                            resize: "vertical",
                            fontFamily: "var(--font-sans)",
                          }}
                        />
                        <div style={{ display: "flex", justifyContent: "flex-end" }}>
                          <button
                            type="submit"
                            className="btn-space-primary"
                            style={{ padding: "11px 22px", fontSize: 13.5 }}
                          >
                            <Send size={14} />
                            <span>Launch Message</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
