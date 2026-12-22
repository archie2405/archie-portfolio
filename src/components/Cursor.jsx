import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth physics spring for outer trailing cyber ring
  const ringX = useSpring(cursorX, { stiffness: 220, damping: 25, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 220, damping: 25, mass: 0.4 });

  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    // Disable custom cursor on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const onEnter = (e) => {
      const el = e.target.closest("[data-cursor='pointer'], a, button, input, textarea, .glass-card");
      if (el) {
        setIsHovered(true);
        if (el.tagName === "A" || el.tagName === "BUTTON" || el.closest("button")) {
          setIsPointer(true);
        }
      }
    };

    const onLeave = (e) => {
      const el = e.target.closest("[data-cursor='pointer'], a, button, input, textarea, .glass-card");
      if (el) {
        setIsHovered(false);
        setIsPointer(false);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [cursorX, cursorY]);

  // Hide on touch devices
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return null;
  }

  return (
    <>
      {/* Central Glowing Core Dot */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovered ? 12 : 8,
          height: isHovered ? 12 : 8,
          borderRadius: "50%",
          background: isPointer ? "#22D3EE" : "#8B5CF6",
          pointerEvents: "none",
          zIndex: 99999,
          boxShadow: isPointer ? "0 0 15px #22D3EE, 0 0 30px #22D3EE" : "0 0 12px #8B5CF6",
          transition: "width 0.2s ease, height 0.2s ease, background 0.25s ease, box-shadow 0.25s ease",
        }}
      />

      {/* Trailing Cyber Orbit Ring */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovered ? 52 : 36,
          height: isHovered ? 52 : 36,
          borderRadius: "50%",
          border: isPointer
            ? "1.5px solid rgba(34,211,238,0.7)"
            : "1.5px solid rgba(139,92,246,0.5)",
          background: isHovered ? "rgba(139,92,246,0.06)" : "transparent",
          boxShadow: isPointer ? "0 0 20px rgba(34,211,238,0.25)" : "none",
          pointerEvents: "none",
          zIndex: 99998,
          transition: "width 0.25s ease, height 0.25s ease, border-color 0.25s ease, background 0.25s ease",
        }}
      />

      {/* Soft second halo gives the cursor a more cinematic trail. */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovered ? 72 : 54,
          height: isHovered ? 72 : 54,
          borderRadius: "50%",
          border: "1px solid rgba(167,139,250,0.14)",
          pointerEvents: "none",
          zIndex: 99997,
          transition: "width 0.3s ease, height 0.3s ease",
        }}
      />
    </>
  );
}
