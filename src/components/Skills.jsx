import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Cybersecurity & Networking", "Development", "Tools & Creative"];

const nodes = [
  // Cybersecurity Nodes
  { id: "kali",        name: "Kali Linux",        cat: "Cybersecurity & Networking", level: "Tool",         x: 18, y: 28, color: "#F59E0B" },
  { id: "wireshark",   name: "Wireshark",         cat: "Cybersecurity & Networking", level: "Tool",         x: 30, y: 18, color: "#F59E0B" },
  { id: "cisco",       name: "Cisco Networking",  cat: "Cybersecurity & Networking", level: "Fundamentals", x: 15, y: 50, color: "#F59E0B" },
  { id: "threat",      name: "Threat Detection",  cat: "Cybersecurity & Networking", level: "Concepts",     x: 28, y: 65, color: "#F59E0B" },
  { id: "cyber",       name: "Cybersecurity",     cat: "Cybersecurity & Networking", level: "Fundamentals", x: 18, y: 82, color: "#F59E0B" },

  // Full-Stack Dev Nodes
  { id: "python",      name: "Python",            cat: "Development", level: "Programming", x: 50, y: 40, color: "#22D3EE" },
  { id: "cpp",         name: "C++",               cat: "Development", level: "Programming", x: 62, y: 26, color: "#22D3EE" },
  { id: "fullstack",   name: "Full-Stack",        cat: "Development", level: "Development", x: 52, y: 68, color: "#22D3EE" },
  { id: "rest",        name: "REST APIs",         cat: "Development", level: "Development", x: 36, y: 42, color: "#22D3EE" },

  // Tools & Platforms Nodes
  { id: "git",         name: "Git & GitHub",      cat: "Tools & Creative", level: "Tools", x: 80, y: 30, color: "#4285F4" },
  { id: "vscode",      name: "VS Code",           cat: "Tools & Creative", level: "Tools", x: 75, y: 60, color: "#007ACC" },
  { id: "excel",       name: "Microsoft Excel",   cat: "Tools & Creative", level: "Productivity", x: 88, y: 50, color: "#10B981" },
  { id: "canva",       name: "Canva",             cat: "Tools & Creative", level: "UI/UX & Posters", x: 68, y: 76, color: "#EC4899" },
  { id: "video",       name: "Video Editing",     cat: "Tools & Creative", level: "Creative", x: 84, y: 78, color: "#8B5CF6" },
];

const connections = [
  ["kali", "wireshark"],
  ["kali", "cisco"],
  ["kali", "threat"],
  ["wireshark", "cyber"],
  ["python", "kali"],
  ["python", "cpp"],
  ["python", "fullstack"],
  ["fullstack", "rest"],
  ["vscode", "fullstack"],
  ["vscode", "python"],
  ["git", "fullstack"],
  ["canva", "video"],
];

export default function Skills() {
  const [activeCat, setActiveCat] = useState("All");
  const [hoveredNode, setHoveredNode] = useState(null);

  const activeNodeObj = nodes.find((n) => n.id === hoveredNode);

  const isLineActive = (from, to) => {
    if (!hoveredNode) return false;
    return from === hoveredNode || to === hoveredNode;
  };

  return (
    <section
      id="skills"
      className="section-padding"
      style={{ position: "relative", zIndex: 10, overflow: "hidden" }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "2.5rem", textAlign: "center" }}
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
            02 — Skill Matrix
          </span>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#F5F5F7",
              lineHeight: 1.1,
            }}
          >
            Skill{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8B5CF6, #22D3EE)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Constellation
            </span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.95rem",
              color: "rgba(245,245,247,0.5)",
              maxWidth: 580,
              margin: "0.75rem auto 0",
            }}
          >
            An interconnected network of development frameworks, security lab platforms, and cloud environments.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.5rem",
            flexWrap: "wrap",
            marginBottom: "2rem",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              style={{
                padding: "0.4rem 1.1rem",
                borderRadius: "9999px",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.8rem",
                fontWeight: 500,
                letterSpacing: "0.05em",
                background: activeCat === cat ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.03)",
                border: activeCat === cat ? "1px solid rgba(139,92,246,0.5)" : "1px solid rgba(255,255,255,0.08)",
                color: activeCat === cat ? "#A78BFA" : "rgba(245,245,247,0.5)",
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive SVG Constellation Canvas */}
        <div
          className="glass-card"
          style={{
            position: "relative",
            width: "100%",
            height: "520px",
            borderRadius: "24px",
            overflow: "hidden",
            background: "radial-gradient(ellipse at center, rgba(139,92,246,0.06) 0%, rgba(5,5,10,0.95) 80%)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
          }}
        >
          <svg
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              inset: 0,
            }}
          >
            {/* Connecting Constellation Lines */}
            {connections.map(([fromId, toId], i) => {
              const fromNode = nodes.find((n) => n.id === fromId);
              const toNode = nodes.find((n) => n.id === toId);
              if (!fromNode || !toNode) return null;

              const active = isLineActive(fromId, toId);
              const dimmed =
                activeCat !== "All" &&
                fromNode.cat !== activeCat &&
                toNode.cat !== activeCat;

              return (
                <line
                  key={i}
                  x1={`${fromNode.x}%`}
                  y1={`${fromNode.y}%`}
                  x2={`${toNode.x}%`}
                  y2={`${toNode.y}%`}
                  stroke={active ? "#22D3EE" : "rgba(139,92,246,0.25)"}
                  strokeWidth={active ? 2.5 : 1}
                  strokeDasharray={active ? "none" : "4 4"}
                  style={{
                    opacity: dimmed ? 0.08 : active ? 1 : 0.4,
                    transition: "all 0.3s ease",
                  }}
                />
              );
            })}

            {/* Constellation Nodes */}
            {nodes.map((node) => {
              const matchesCat = activeCat === "All" || node.cat === activeCat;
              const isHovered = hoveredNode === node.id;

              return (
                <g
                  key={node.id}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  style={{ cursor: "pointer" }}
                >
                  {/* Outer aura on hover */}
                  {isHovered && (
                    <circle
                      cx={`${node.x}%`}
                      cy={`${node.y}%`}
                      r="22"
                      fill={node.color}
                      opacity="0.15"
                      style={{ transition: "all 0.3s ease" }}
                    />
                  )}

                  {/* Core Node Circle */}
                  <circle
                    cx={`${node.x}%`}
                    cy={`${node.y}%`}
                    r={isHovered ? 10 : matchesCat ? 6 : 4}
                    fill={matchesCat ? node.color : "rgba(255,255,255,0.2)"}
                    stroke={isHovered ? "#F5F5F7" : "none"}
                    strokeWidth={2}
                    style={{
                      opacity: matchesCat ? 1 : 0.2,
                      transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      filter: matchesCat ? `drop-shadow(0 0 8px ${node.color})` : "none",
                    }}
                  />

                  {/* Label Text */}
                  <text
                    x={`${node.x}%`}
                    y={`${node.y + 5}%`}
                    textAnchor="middle"
                    fill={matchesCat ? (isHovered ? "#F5F5F7" : "rgba(245,245,247,0.75)") : "rgba(245,245,247,0.15)"}
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: isHovered ? "0.85rem" : "0.75rem",
                      fontWeight: isHovered ? 700 : 500,
                      pointerEvents: "none",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {node.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Hover Detail Card inside canvas bottom */}
          <AnimatePresence>
            {activeNodeObj && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: "absolute",
                  bottom: "1.5rem",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "rgba(5,5,10,0.85)",
                  border: `1px solid ${activeNodeObj.color}60`,
                  boxShadow: `0 0 25px ${activeNodeObj.color}30`,
                  borderRadius: "16px",
                  padding: "0.75rem 1.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1.2rem",
                  backdropFilter: "blur(12px)",
                  zIndex: 20,
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: activeNodeObj.color,
                    boxShadow: `0 0 10px ${activeNodeObj.color}`,
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: "#F5F5F7",
                    }}
                  >
                    {activeNodeObj.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.75rem",
                      color: "rgba(245,245,247,0.5)",
                    }}
                  >
                    {activeNodeObj.cat} • <span style={{ color: activeNodeObj.color }}>{activeNodeObj.level}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
