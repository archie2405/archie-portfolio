import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const skills = [
  { 
    label: "CYBERSECURITY", 
    ghost: "CYBERSECURITY", 
    color: "#F59E0B",
    subtitle: "Ethical Hacking • Web Security • Digital Forensics • Secure Development"
  },
  { 
    label: "FULL-STACK DEV", 
    ghost: "FULL-STACK DEV", 
    color: "#22D3EE",
    subtitle: "Responsive Websites • Frontend • Backend • REST APIs • Databases"
  },
  { 
    label: "UI / UX DESIGN", 
    ghost: "UI / UX DESIGN", 
    color: "#8B5CF6",
    subtitle: "UI/UX Design • Canva • Poster Design • Branding • Social Media Creatives"
  },
  { 
    label: "CONTENT CREATION", 
    ghost: "CONTENT CREATION", 
    color: "#EC4899",
    subtitle: "Video Editing • Photography • Visual Storytelling • Creative Content"
  },
];

function GhostRow({ item }) {
  const ref = useRef(null);
  
  // Animate on scroll relative to the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Spring smoothing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Transform ghost offset based on scroll
  const xOffset = useTransform(smoothProgress, [0, 0.5, 1], [-80, 20, -80]);

  return (
    <div
      ref={ref}
      className="ghost-row group"
      style={{
        position: "relative",
        padding: "2rem 0",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        cursor: "default"
      }}
    >
      <div
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "0.8rem",
          letterSpacing: "0.15em",
          color: "rgba(245,245,247,0.3)",
          marginBottom: "0.5rem"
        }}
      >
        WHAT I DO
      </div>
      
      <div style={{ position: "relative", overflow: "hidden" }}>
        {/* Ghost Text (Behind) */}
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 800,
            lineHeight: 1,
            color: "rgba(255,255,255,0.03)", // very subtle
            whiteSpace: "nowrap",
            x: xOffset,
            pointerEvents: "none",
            WebkitTextStroke: "1px rgba(255,255,255,0.08)",
          }}
        >
          {item.ghost}
        </motion.div>

        {/* Solid Text (Front) */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 800,
            lineHeight: 1,
            color: "#F5F5F7",
            whiteSpace: "nowrap",
            transition: "color 0.3s ease",
            marginBottom: "0.5rem",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = item.color;
            e.currentTarget.nextElementSibling.style.color = item.color;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "#F5F5F7";
            e.currentTarget.nextElementSibling.style.color = "rgba(245,245,247,0.5)";
          }}
        >
          {item.label}
        </div>
        
        {/* Subtitle */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
            color: "rgba(245,245,247,0.5)",
            letterSpacing: "0.05em",
            transition: "color 0.3s ease",
          }}
        >
          {item.subtitle}
        </div>
      </div>
    </div>
  );
}

export default function WhatIDo() {
  return (
    <section id="whatido" className="section-padding" style={{ position: "relative", zIndex: 10 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "4rem 0" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {skills.map((item, idx) => (
            <GhostRow key={idx} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
