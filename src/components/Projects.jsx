import { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Code2, GitBranch, ScanSearch, ShieldCheck } from "lucide-react";
import { projects } from "../data/projects";

// ─── 3D Tilt Card ─────────────────────────────────────────────────
function TiltCard({ project, index }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 30,
  });

  const isMobile =
    typeof window !== "undefined" && window.innerWidth < 768;

  const handleMouseMove = (e) => {
    if (isMobile) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const gradients = [
    "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(34,211,238,0.08))",
    "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(59,130,246,0.08))",
    "linear-gradient(135deg, rgba(236,72,153,0.15), rgba(139,92,246,0.08))",
  ];

  const borderColors = [
    "rgba(139,92,246,0.25)",
    "rgba(34,211,238,0.25)",
    "rgba(236,72,153,0.25)",
  ];

  const glowColors = [
    "0 0 40px rgba(139,92,246,0.2)",
    "0 0 40px rgba(34,211,238,0.2)",
    "0 0 40px rgba(236,72,153,0.2)",
  ];
  const visualIcons = [ShieldCheck, ScanSearch, Code2];
  const VisualIcon = visualIcons[index % visualIcons.length];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        rotateX: isMobile ? 0 : rotateX,
        rotateY: isMobile ? 0 : rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        whileHover={{
          borderColor: borderColors[index % 3],
          boxShadow: glowColors[index % 3],
        }}
        style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20,
          overflow: "hidden",
          cursor: "pointer",
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Project header gradient strip */}
        <div
          style={{
            height: 180,
            background: gradients[index % 3],
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Abstract project visual */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Decorative circles */}
            {[80, 120, 160].map((size, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  border: `1px solid ${
                    index % 3 === 0
                      ? "rgba(139,92,246,0.3)"
                      : index % 3 === 1
                      ? "rgba(34,211,238,0.3)"
                      : "rgba(236,72,153,0.3)"
                  }`,
                  opacity: 0.6 - i * 0.15,
                }}
              />
            ))}
            <VisualIcon size={48} strokeWidth={1.25} color={index % 3 === 0 ? "#C4B5FD" : index % 3 === 1 ? "#67E8F9" : "#F9A8D4"} style={{ position: "relative", zIndex: 1 }} />
          </div>

          {/* Featured badge */}
          {project.featured && (
            <div
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                background: "rgba(139,92,246,0.25)",
                border: "1px solid rgba(139,92,246,0.4)",
                borderRadius: "9999px",
                padding: "0.2rem 0.7rem",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#A78BFA",
              }}
            >
              Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: "1.75rem", flex: 1, display: "flex", flexDirection: "column" }}>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "1.2rem",
              fontWeight: 700,
              color: "#F5F5F7",
              marginBottom: "0.75rem",
              letterSpacing: "-0.01em",
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.9rem",
              color: "rgba(245,245,247,0.55)",
              lineHeight: 1.65,
              marginBottom: "1.25rem",
              flex: 1,
            }}
          >
            {project.description}
          </p>

          {/* Tags */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.4rem",
              marginBottom: "1.5rem",
            }}
          >
            {project.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.45rem 1rem",
                borderRadius: "9999px",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                fontSize: "0.8rem",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(245,245,247,0.6)",
                textDecoration: "none",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                e.currentTarget.style.color = "#F5F5F7";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                e.currentTarget.style.color = "rgba(245,245,247,0.6)";
              }}
            >
              <GitBranch size={13} />
              Explore on GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Projects section ─────────────────────────────────────────────
export default function Projects() {
  return (
    <section
      id="projects"
      className="section-padding"
      style={{ position: "relative", zIndex: 10 }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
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
              color: "#22D3EE",
              display: "block",
              marginBottom: "0.75rem",
            }}
          >
            02 — Projects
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
            Things I've{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #22D3EE, #8B5CF6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              built & shipped
            </span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "rgba(245,245,247,0.45)",
              marginTop: "1rem",
              maxWidth: 500,
              margin: "1rem auto 0",
            }}
          >
            Practical builds across cybersecurity, full-stack development, and digital experiences. Each card includes the key skills used—open it on GitHub to explore more.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {projects.map((project, i) => (
            <TiltCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* View more CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ textAlign: "center", marginTop: "3rem" }}
        >
          <a
            href="https://github.com/archie2405"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ textDecoration: "none" }}
          >
            <GitBranch size={16} />
            View all on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
