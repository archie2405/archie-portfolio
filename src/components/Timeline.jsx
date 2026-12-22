import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "../data/timeline";

gsap.registerPlugin(ScrollTrigger);

const typeIcons = {
  experience: "💼",
  education:  "🎓",
  creative:   "🎬",
};

const typeColors = {
  experience: "#8B5CF6",
  education:  "#22D3EE",
  creative:   "#EC4899",
};

// ─── Detect mobile ────────────────────────────────────────────────
function useIsMobile() {
  const [mobile, setMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const handler = () => setMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return mobile;
}

export default function Timeline() {
  const lineRef    = useRef(null);
  const sectionRef = useRef(null);
  const isMobile   = useIsMobile();

  useEffect(() => {
    if (!lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { strokeDashoffset: 2000 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end:   "bottom 30%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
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
              fontFamily:    "'Space Grotesk', sans-serif",
              fontSize:      "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color:         "#22D3EE",
              display:       "block",
              marginBottom:  "0.75rem",
            }}
          >
            04 — Timeline
          </span>
          <h2
            style={{
              fontFamily:    "'Space Grotesk', sans-serif",
              fontSize:      "clamp(2rem, 5vw, 3.5rem)",
              fontWeight:    700,
              letterSpacing: "-0.03em",
              color:         "#F5F5F7",
              lineHeight:    1.1,
            }}
          >
            The journey{" "}
            <span
              style={{
                background:           "linear-gradient(135deg, #22D3EE, #8B5CF6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor:  "transparent",
                backgroundClip:       "text",
              }}
            >
              so far
            </span>
          </h2>
        </motion.div>

        {/* ── Mobile: single column ─────────────────────────── */}
        {isMobile ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", position: "relative" }}>
            {/* Vertical line */}
            <div
              style={{
                position:   "absolute",
                left:       22,
                top:        0,
                bottom:     0,
                width:      2,
                background: "linear-gradient(180deg, #8B5CF680, #22D3EE80, #EC489980)",
                borderRadius: 1,
              }}
            />
            {timeline.map((item, i) => {
              const color = typeColors[item.type];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: "flex", gap: "1rem", paddingLeft: 8 }}
                >
                  {/* Dot */}
                  <motion.div
                    whileInView={{ scale: [0, 1.3, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                    style={{
                      width:          30,
                      height:         30,
                      borderRadius:   "50%",
                      background:     `${color}20`,
                      border:         `2px solid ${color}`,
                      display:        "flex",
                      alignItems:     "center",
                      justifyContent: "center",
                      fontSize:       "0.85rem",
                      boxShadow:      `0 0 14px ${color}40`,
                      flexShrink:     0,
                      position:       "relative",
                      zIndex:         1,
                    }}
                  >
                    {typeIcons[item.type]}
                  </motion.div>

                  {/* Card */}
                  <TimelineCard item={item} color={color} align="left" />
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* ── Desktop: alternating layout ──────────────────── */
          <div style={{ position: "relative" }}>
            {/* SVG line */}
            <svg
              style={{
                position:      "absolute",
                left:          "50%",
                top:           0,
                transform:     "translateX(-50%)",
                width:         2,
                height:        "100%",
                overflow:      "visible",
                pointerEvents: "none",
              }}
              aria-hidden="true"
            >
              <line
                ref={lineRef}
                x1="1" y1="0" x2="1" y2="100%"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeDasharray="2000"
                strokeDashoffset="2000"
              />
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#8B5CF6" stopOpacity="0.8" />
                  <stop offset="50%"  stopColor="#22D3EE" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#EC4899" stopOpacity="0.8" />
                </linearGradient>
              </defs>
            </svg>

            <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
              {timeline.map((item, i) => {
                const isLeft = i % 2 === 0;
                const color  = typeColors[item.type];
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      display:             "grid",
                      gridTemplateColumns: "1fr 60px 1fr",
                      alignItems:          "center",
                      gap:                 "1rem",
                    }}
                  >
                    {/* Left slot */}
                    <div style={{ gridColumn: 1, gridRow: 1 }}>
                      {isLeft && <TimelineCard item={item} color={color} align="right" />}
                    </div>

                    {/* Center dot */}
                    <div
                      style={{
                        gridColumn:     2,
                        gridRow:        1,
                        display:        "flex",
                        alignItems:     "center",
                        justifyContent: "center",
                      }}
                    >
                      <motion.div
                        whileInView={{ scale: [0, 1.2, 1] }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        style={{
                          width:          44,
                          height:         44,
                          borderRadius:   "50%",
                          background:     `${color}20`,
                          border:         `2px solid ${color}`,
                          display:        "flex",
                          alignItems:     "center",
                          justifyContent: "center",
                          fontSize:       "1.1rem",
                          boxShadow:      `0 0 20px ${color}40`,
                          flexShrink:     0,
                          zIndex:         1,
                          position:       "relative",
                        }}
                      >
                        {typeIcons[item.type]}
                      </motion.div>
                    </div>

                    {/* Right slot */}
                    <div style={{ gridColumn: 3, gridRow: 1 }}>
                      {!isLeft && <TimelineCard item={item} color={color} align="left" />}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function TimelineCard({ item, color, align }) {
  return (
    <div
      className="glass-card glass-card-hover"
      style={{
        padding:  "1.5rem",
        textAlign: align,
        position: "relative",
        overflow: "hidden",
        flex:     1,
      }}
    >
      {/* Accent bar */}
      <div
        style={{
          position:   "absolute",
          top:        0,
          left:       align === "right" ? "auto" : 0,
          right:      align === "right" ? 0 : "auto",
          width:      3,
          height:     "100%",
          background: `linear-gradient(180deg, ${color}, transparent)`,
        }}
      />

      <div
        style={{
          fontFamily:    "'Space Grotesk', sans-serif",
          fontSize:      "0.7rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color:         color,
          marginBottom:  "0.5rem",
        }}
      >
        {item.period}
      </div>

      <h3
        style={{
          fontFamily:    "'Space Grotesk', sans-serif",
          fontSize:      "1.05rem",
          fontWeight:    700,
          color:         "#F5F5F7",
          marginBottom:  "0.25rem",
          letterSpacing: "-0.01em",
        }}
      >
        {item.title}
      </h3>

      <div
        style={{
          fontFamily:   "'Inter', sans-serif",
          fontSize:     "0.82rem",
          color:        color,
          marginBottom: "0.85rem",
          opacity:      0.85,
        }}
      >
        {item.company}
      </div>

      <p
        style={{
          fontFamily:   "'Inter', sans-serif",
          fontSize:     "0.875rem",
          color:        "rgba(245,245,247,0.55)",
          lineHeight:   1.6,
          marginBottom: "1rem",
        }}
      >
        {item.description}
      </p>

      <div
        style={{
          display:        "flex",
          flexWrap:       "wrap",
          gap:            "0.35rem",
          justifyContent: align === "right" ? "flex-end" : "flex-start",
        }}
      >
        {item.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding:      "0.2rem 0.6rem",
              borderRadius: "9999px",
              fontSize:     "0.7rem",
              fontFamily:   "'Space Grotesk', sans-serif",
              fontWeight:   500,
              background:   `${color}15`,
              border:       `1px solid ${color}25`,
              color:        color,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
