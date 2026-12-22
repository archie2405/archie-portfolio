import { motion } from "framer-motion";
import ScrollBadge from "./ScrollBadge";
import ProfileSignal from "./ProfileSignal";

const techStack = [
  "Python", "C++", "Full-Stack Development", "REST APIs", "Git", "GitHub",
  "Kali Linux", "Wireshark", "Cisco Networking", "Threat Detection",
  "Visual Studio Code", "Microsoft Excel", "Digital Marketing", "Canva", "UI/UX Design", "Poster Design", "Video Editing",
];

export default function About() {
  return (
    <section
      id="about"
      className="section-padding"
      style={{ position: "relative", zIndex: 10 }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "4rem" }}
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
            01 — About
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
            The mind behind
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #8B5CF6, #22D3EE)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              code, craft & curiosity
            </span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
            gap: "2rem",
            alignItems: "start",
          }}
        >
          {/* Bio card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card"
            style={{ padding: "2.5rem" }}
          >
            <ProfileSignal />

            {/* Quick stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1rem",
                marginTop: "2rem",
                paddingTop: "2rem",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {[
                { value: "6", label: "Projects listed" },
                { value: "Creative", label: "Design + code" },
                { value: "2028", label: "Expected graduation" },
              ].map((stat) => (
                <div key={stat.label} style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "1.75rem",
                      fontWeight: 700,
                      background: "linear-gradient(135deg, #8B5CF6, #22D3EE)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.75rem",
                      color: "rgba(245,245,247,0.45)",
                      marginTop: "0.25rem",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ marginTop: "4rem", overflow: "hidden" }}
        >
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(245,245,247,0.3)",
              marginBottom: "1.25rem",
              textAlign: "center",
            }}
          >
            Tools I use to make ideas real
          </p>
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: 120,
                zIndex: 1,
                background:
                  "linear-gradient(90deg, #05050A 0%, transparent 100%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                bottom: 0,
                width: 120,
                zIndex: 1,
                background:
                  "linear-gradient(270deg, #05050A 0%, transparent 100%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: "1rem",
                animation: "marquee 30s linear infinite",
                width: "max-content",
              }}
            >
              {[...techStack, ...techStack].map((tech, i) => (
                <span
                  key={i}
                  className="tag-chip"
                  style={{ whiteSpace: "nowrap" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator - Rotating Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{
            marginTop: "6rem",
            display: "flex",
            justifyContent: "center",
            opacity: 0.8,
          }}
        >
          <ScrollBadge targetId="#projects" text="EXPLORE • EXPLORE • EXPLORE • " />
        </motion.div>
      </div>
    </section>
  );
}
