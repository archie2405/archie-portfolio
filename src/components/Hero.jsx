import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Mail, Download } from "lucide-react";
import ScrollBadge from "./ScrollBadge";

// ─── Typewriter hook ──────────────────────────────────────────────
function useTypewriter(text, speed = 35, delay = 0) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, started]);

  return displayed;
}

function useRotatingTypewriter(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const complete = text === word;
    const empty = text.length === 0;
    const delay = complete ? 1500 : deleting ? 38 : 72;
    const timer = setTimeout(() => {
      if (complete) setDeleting(true);
      else if (deleting && empty) {
        setDeleting(false);
        setWordIndex((current) => (current + 1) % words.length);
      } else {
        setText((current) => deleting ? current.slice(0, -1) : word.slice(0, current.length + 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [deleting, text, wordIndex, words]);

  return text;
}

// ─── Stagger variants ──────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ visible }) {
  const sectionRef = useRef(null);

  // Resume-ready tagline
  const tagline = useTypewriter(
    "Code by day, cuts by night — full-stack development meets content creation.",
    30,
    1400
  );
  const role = useRotatingTypewriter([
    "Full-Stack Developer",
    "WordPress Website Designer",
    "Social Media Manager",
    "Graphic Designer",
    "Canva Pro Creator",
    "Video Editor",
    "UI/UX Designer",
  ]);

  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 10,
        padding: "5.25rem 1.5rem 2.5rem",
        overflow: "hidden",
      }}
    >
      {/* Hero Content Wrapper */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={visible ? "visible" : "hidden"}
        style={{
          textAlign: "center",
          maxWidth: 900,
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Pre-title label */}
        <motion.div variants={itemVariants}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.35rem 1rem",
              borderRadius: "9999px",
              background: "rgba(139,92,246,0.1)",
              border: "1px solid rgba(139,92,246,0.25)",
              fontSize: "0.8rem",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#A78BFA",
              marginBottom: "1.5rem",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#22D3EE",
                boxShadow: "0 0 8px #22D3EE",
                display: "inline-block",
                animation: "pulseGlow 2s ease-in-out infinite",
              }}
            />
            Open to meaningful opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h2
          className="hero-name"
          variants={itemVariants}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            fontWeight: 700,
            color: "#A78BFA",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "1rem",
            textShadow: "0 0 20px rgba(139,92,246,0.3)",
          }}
        >
          ARCHIE GANDHI
        </motion.h2>

        {/* Headline */}
        <div style={{ marginBottom: "1.15rem" }}>
          {["DIGITAL IDEAS.", "MADE REAL."].map((line) => (
            <motion.h1
              className="hero-title"
              key={line}
              variants={itemVariants}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(2.7rem, 6vw, 5.8rem)",
                fontWeight: 800,
                lineHeight: 1.0,
                letterSpacing: "-0.04em",
              color: line === "MADE REAL." ? "transparent" : "#F5F5F7",
                background:
                  line === "MADE REAL."
                    ? "linear-gradient(135deg, #8B5CF6 0%, #22D3EE 100%)"
                    : "none",
                WebkitBackgroundClip: line === "MADE REAL." ? "text" : "none",
                backgroundClip: line === "MADE REAL." ? "text" : "none",
                margin: 0,
                textTransform: "uppercase",
              }}
            >
              {line}
            </motion.h1>
          ))}
        </div>

        {/* Resume-Ready Role Line */}
        <motion.div variants={itemVariants} className="role-typewriter">
          {role}<span className="type-caret" aria-hidden="true">|</span>
        </motion.div>
        <motion.div
          variants={itemVariants}
          style={{
            marginBottom: "1rem",
          }}
        >
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 0,
              color: "#67E8F9",
              letterSpacing: "0.05em",
            }}
          >
            Full-Stack Developer · Cybersecurity Enthusiast · Content Creator & Video Editor
          </span>
        </motion.div>

        {/* Resume-Ready Tagline */}
        <motion.p
          variants={itemVariants}
          style={{
            fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(0.95rem, 1.8vw, 1.1rem)",
            color: "rgba(245,245,247,0.75)",
            maxWidth: 720,
            margin: "0 auto 1.75rem",
            lineHeight: 1.6,
            minHeight: "3em",
          }}
        >
          {tagline}
          <span
            style={{
              display: "inline-block",
              width: 2,
              height: "1.1em",
              background: "#8B5CF6",
              marginLeft: 3,
              verticalAlign: "middle",
              animation: "pulseGlow 1s ease-in-out infinite",
            }}
          />
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            className="btn-primary"
            onClick={() => handleScroll("#projects")}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <ExternalLink size={16} />
              Explore Work
            </span>
          </button>
          <button
            className="btn-outline"
            onClick={() => handleScroll("#contact")}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Mail size={16} />
              Start a Project
            </span>
          </button>
          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download
            className="btn-outline"
            style={{ textDecoration: "none" }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Download size={16} />
              Download CV
            </span>
          </a>
        </motion.div>

        {/* Scroll indicator - Rotating Badge */}
        <motion.div
          variants={itemVariants}
          style={{
            position: "absolute",
            bottom: "-6rem",
            left: "50%",
            transform: "translateX(-50%)",
            opacity: 0.8,
          }}
        >
          <ScrollBadge targetId="#about" text="SCROLL • SCROLL • SCROLL • " />
        </motion.div>
      </motion.div>
    </section>
  );
}
