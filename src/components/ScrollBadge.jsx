import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

export default function ScrollBadge({ targetId, text = "PRESS • PRESS • PRESS • " }) {
  const badgeRef = useRef(null);

  useEffect(() => {
    // GSAP infinite rotation
    gsap.to(badgeRef.current, {
      rotation: 360,
      duration: 15,
      repeat: -1,
      ease: "linear",
    });
  }, []);

  const handleClick = () => {
    const el = document.querySelector(targetId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      style={{
        position: "relative",
        width: 100,
        height: 100,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 20,
      }}
    >
      {/* Rotating SVG Text */}
      <svg
        ref={badgeRef}
        viewBox="0 0 100 100"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        <path
          id="textPath"
          d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
          fill="none"
        />
        <text
          fill="rgba(245,245,247,0.7)"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.9rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          <textPath href="#textPath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Center Pointer Dot */}
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#8B5CF6",
          boxShadow: "0 0 10px #8B5CF6",
          position: "relative",
          zIndex: 2,
        }}
      />
    </motion.div>
  );
}
