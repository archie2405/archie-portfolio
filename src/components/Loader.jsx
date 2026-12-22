import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

export default function Loader({ onComplete }) {
  const containerRef = useRef(null);
  const streaksRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete && onComplete();
      },
    });

    // Animate star streaks outward
    streaksRef.current.forEach((el, i) => {
      if (!el) return;
      const angle = (i / streaksRef.current.length) * Math.PI * 2;
      const dist = 300 + Math.random() * 200;
      tl.fromTo(
        el,
        { x: 0, y: 0, scaleX: 0, opacity: 1 },
        {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          scaleX: 8 + Math.random() * 4,
          opacity: 0,
          duration: 0.7 + Math.random() * 0.3,
          ease: "power3.out",
        },
        i * 0.02
      );
    });

    // Fade out the entire loader overlay
    tl.to(
      containerRef.current,
      { opacity: 0, duration: 0.4, ease: "power2.in" },
      "-=0.2"
    );
  }, [onComplete]);

  // Generate streak elements
  const streakCount = 24;

  return (
    <motion.div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#05050A",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Center brand graphic */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)",
            border: "1.5px solid rgba(34,211,238,0.6)",
            boxShadow: "0 0 20px rgba(34,211,238,0.4)",
            margin: "0 auto",
            animation: "pulseGlow 1.5s ease-in-out infinite",
          }}
        />
      </div>

      {/* Warp streaks */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        {Array.from({ length: streakCount }).map((_, i) => {
          const angle = (i / streakCount) * 360;
          return (
            <div
              key={i}
              ref={(el) => (streaksRef.current[i] = el)}
              style={{
                position: "absolute",
                width: 2,
                height: 2,
                borderRadius: "50%",
                background: i % 2 === 0 ? "#8B5CF6" : "#22D3EE",
                transform: `rotate(${angle}deg)`,
                transformOrigin: "center center",
              }}
            />
          );
        })}
      </div>
    </motion.div>
  );
}
