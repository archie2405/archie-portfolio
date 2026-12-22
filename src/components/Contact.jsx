import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, Send, MapPin } from "lucide-react";

// ─── Brand SVG Icons ──────────────────────────────────────────────
const GithubIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);



const socials = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/archie2405", color: "#F5F5F7" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/in/archiegandhi", color: "#0A66C2" },
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submissionState, setSubmissionState] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionState("sending");
    try {
      const response = await fetch("https://formsubmit.co/ajax/archiegandhi06@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formState,
          _subject: `New portfolio message from ${formState.name}`,
          _replyto: formState.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!response.ok) throw new Error("Form submission failed");
      setSubmissionState("sent");
      setFormState({ name: "", email: "", message: "" });
    } catch {
      setSubmissionState("error");
    }
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ position: "relative", zIndex: 10 }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "4rem", textAlign: "center" }}
        >
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#8B5CF6",
              display: "block",
              marginBottom: "0.75rem",
            }}
          >
            05 — Contact
          </span>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#F5F5F7",
              lineHeight: 1.1,
              marginBottom: "1rem",
            }}
          >
            Let's build something{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8B5CF6, #22D3EE)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              extraordinary
            </span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "rgba(245,245,247,0.45)",
              maxWidth: 500,
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Whether you're launching a startup, strengthening security, designing a brand, creating content, or bringing an idea to life—I'd love to be part of the journey.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
            gap: "2rem",
          }}
        >
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card"
            style={{
              padding: "2.5rem",
              background: "linear-gradient(145deg, rgba(139,92,246,0.13), rgba(7,12,28,0.7) 48%, rgba(34,211,238,0.08))",
              borderColor: "rgba(167,139,250,0.2)",
              boxShadow: "0 20px 70px rgba(5,5,10,0.3), inset 0 1px 0 rgba(255,255,255,0.07)",
            }}
          >
            {submissionState === "sent" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: "center", padding: "2rem 0" }}
              >
                <CheckCircle2 size={50} color="#67E8F9" strokeWidth={1.35} style={{ marginBottom: "1rem" }} />
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#F5F5F7",
                    marginBottom: "0.5rem",
                  }}
                >
                  Message sent!
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: "rgba(245,245,247,0.5)",
                    fontSize: "0.9rem",
                  }}
                >
                  Thanks — your message was delivered. I'll get back to you soon.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setSubmissionState("idle")}
                  style={{ marginTop: "1.5rem" }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Send size={15} />
                    Send another message
                  </span>
                </button>
              </motion.div>
            ) : (
              <form name="portfolio-contact" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "#F5F5F7",
                    marginBottom: "0.25rem",
                  }}
                >
                  Send a message
                </h3>

                {[
                  { label: "Your name", key: "name", type: "text", placeholder: "John Doe" },
                  { label: "Email address", key: "email", type: "email", placeholder: "john@example.com" },
                ].map((field) => (
                  <div key={field.key}>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "0.8rem",
                        fontWeight: 500,
                        color: "rgba(245,245,247,0.5)",
                        marginBottom: "0.4rem",
                        letterSpacing: "0.03em",
                      }}
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      required
                      placeholder={field.placeholder}
                      value={formState[field.key]}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, [field.key]: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        borderRadius: 10,
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "#F5F5F7",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.9rem",
                        outline: "none",
                        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "rgba(139,92,246,0.5)";
                        e.target.style.boxShadow = "0 0 0 3px rgba(139,92,246,0.1)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "rgba(255,255,255,0.08)";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  </div>
                ))}

                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      color: "rgba(245,245,247,0.5)",
                      marginBottom: "0.4rem",
                      letterSpacing: "0.03em",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project, idea, or just say hello..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    style={{
                      width: "100%",
                      padding: "0.75rem 1rem",
                      borderRadius: 10,
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#F5F5F7",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9rem",
                      outline: "none",
                      resize: "vertical",
                      minHeight: 120,
                      transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "rgba(139,92,246,0.5)";
                      e.target.style.boxShadow = "0 0 0 3px rgba(139,92,246,0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(255,255,255,0.08)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                {submissionState === "error" && (
                  <p style={{ color: "#FCA5A5", fontSize: "0.85rem" }}>Message could not be sent. Please email me directly at archiegandhi06@gmail.com.</p>
                )}
                <button type="submit" disabled={submissionState === "sending"} className="btn-primary" style={{ alignSelf: "flex-start", opacity: submissionState === "sending" ? 0.7 : 1 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Send size={15} />
                    {submissionState === "sending" ? "Sending..." : "Send Message"}
                  </span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Info + socials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            {/* Email card */}
            <div className="glass-card" style={{ padding: "1.75rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "0.5rem",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "rgba(139,92,246,0.15)",
                    border: "1px solid rgba(139,92,246,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Mail size={16} color="#A78BFA" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.8rem",
                      color: "rgba(245,245,247,0.4)",
                    }}
                  >
                    Email
                  </div>
                  <a
                    href="mailto:archiegandhi06@gmail.com"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "#A78BFA",
                      textDecoration: "none",
                    }}
                  >
                    archiegandhi06@gmail.com
                  </a>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "rgba(34,211,238,0.10)",
                    border: "1px solid rgba(34,211,238,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <MapPin size={16} color="#67E8F9" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.8rem",
                      color: "rgba(245,245,247,0.4)",
                    }}
                  >
                    Location
                  </div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "#67E8F9",
                    }}
                  >
                    India
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="glass-card" style={{ padding: "1.75rem" }}>
              <p
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.8rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(245,245,247,0.3)",
                  marginBottom: "1.25rem",
                }}
              >
                Find me online
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {socials.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.85rem",
                      textDecoration: "none",
                      padding: "0.6rem 0.75rem",
                      borderRadius: 10,
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.05)",
                      transition: "background 0.25s ease, border-color 0.25s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                    }}
                  >
                    <social.icon size={18} color={social.color} />
                    <span
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "0.9rem",
                        fontWeight: 500,
                        color: "rgba(245,245,247,0.7)",
                      }}
                    >
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            textAlign: "center",
            marginTop: "5rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.85rem",
              color: "rgba(245,245,247,0.25)",
            }}
          >
            “Where code meets creativity, ideas become experiences.”
            <br />
            <span style={{ color: "rgba(139,92,246,0.5)", marginTop: "0.25rem", display: "block" }}>
              © {new Date().getFullYear()} ARCHIE GANDHI. All rights reserved.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
