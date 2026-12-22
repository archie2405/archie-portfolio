import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Resume-Ready Kinetic Mindset Phrases
const phrases = [
  "Curious by design.",
  "I learn systems from the inside out.",
  "I build with purpose and precision.",
  "Then I turn the process into a story."
];

export default function Motto() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 2200); // Fast 2.2 second cycle as specified
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="motto"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        zIndex: 10,
        background: "transparent",
      }}
    >
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "0 2rem",
          maxWidth: 1050,
          width: "100%",
        }}
      >
        {/* Section Pill Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            style={{
              display: "inline-block",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#A78BFA",
              padding: "0.4rem 1.2rem",
              borderRadius: "9999px",
              background: "rgba(139,92,246,0.12)",
              border: "1px solid rgba(139,92,246,0.25)",
              marginBottom: "3rem",
              backdropFilter: "blur(8px)",
            }}
          >
            THE MINDSET
          </span>
        </motion.div>

        {/* Dynamic Changing Phrases */}
        <div
          style={{
            position: "relative",
            minHeight: "180px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.h2
              key={index}
              initial={{ opacity: 0, y: 25, filter: "blur(12px)", scale: 0.95 }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0, y: -25, filter: "blur(12px)", scale: 1.05 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(2.2rem, 6vw, 5rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
                color: "#F5F5F7",
                margin: 0,
                position: "absolute",
                width: "100%",
                textShadow: "0 6px 30px rgba(0,0,0,0.9)",
              }}
            >
              <span
                style={{
                  background:
                    index % 2 === 0
                      ? "linear-gradient(135deg, #F5F5F7 30%, #A78BFA 100%)"
                      : "linear-gradient(135deg, #F5F5F7 30%, #67E8F9 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {phrases[index]}
              </span>
            </motion.h2>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
