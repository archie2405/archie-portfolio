import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// Sleek SVG Cyber Icons replacing emojis
const Icons = {
  Curiosity: ({ color }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
  Creativity: ({ color }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  ),
  Development: ({ color }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  Cybersecurity: ({ color }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Leadership: ({ color }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  AlwaysBuilding: ({ color }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    </svg>
  ),
};

const chapters = [
  {
    key: "Curiosity",
    title: "Curiosity",
    content: "Everything began with curiosity. I was always interested in understanding how technology works and how ideas could be transformed into something people could actually use.",
    color: "#8B5CF6"
  },
  {
    key: "Creativity",
    title: "Creativity",
    content: "I naturally gravitated toward visual creativity. I started exploring video editing, poster design, branding, social media content, and digital storytelling. Creating visuals became more than just a hobby—it became another way to solve problems and express ideas.",
    color: "#EC4899"
  },
  {
    key: "Development",
    title: "Development",
    content: "As I continued learning, I discovered the world of programming and full-stack development. Building responsive websites and web applications showed me how creativity and logic could work together to create meaningful digital experiences.",
    color: "#22D3EE"
  },
  {
    key: "Cybersecurity",
    title: "Cybersecurity",
    content: "While building applications, I became curious about how they could be protected. That curiosity led me into cybersecurity, where I'm actively exploring ethical hacking, web security, secure development, and digital forensics. This is the field I want to pursue professionally, and I'm continuously learning through projects, labs, and hands-on practice.",
    color: "#F59E0B"
  },
  {
    key: "Leadership",
    title: "Leadership",
    content: "Beyond technical skills, I've learned the value of collaboration and communication by contributing to student communities, leading creative initiatives, and working with teams. Every experience has helped me grow both personally and professionally.",
    color: "#10B981"
  },
  {
    key: "AlwaysBuilding",
    title: "Always Building",
    content: "I don't believe learning ever stops. Every project, challenge, and idea adds another layer to who I'm becoming. I'm constantly exploring new technologies, improving existing skills, and building things that challenge me to grow.",
    color: "#F43F5E"
  }
];

function ChapterCard({ chapter }) {
  const cardRef = useRef(null);
  
  const { scrollYProgress: cardProgress } = useScroll({
    target: cardRef,
    offset: ["start 85%", "center center"]
  });

  const opacity = useTransform(cardProgress, [0, 1], [0.3, 1]);
  const y = useTransform(cardProgress, [0, 1], [50, 0]);
  const scale = useTransform(cardProgress, [0, 1], [0.95, 1]);

  const IconComponent = Icons[chapter.key];

  return (
    <motion.div
      ref={cardRef}
      style={{
        opacity,
        y,
        scale,
        position: "relative",
        padding: "2rem",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)",
        maxWidth: 720,
        margin: "0 auto 4rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        zIndex: 2,
      }}
      whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)", borderColor: `${chapter.color}40` }}
      transition={{ duration: 0.3 }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <div 
          style={{ 
            width: 44, 
            height: 44, 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            background: `${chapter.color}15`, 
            borderRadius: "12px",
            border: `1px solid ${chapter.color}40`,
            boxShadow: `0 0 15px ${chapter.color}25`
          }}
        >
          {IconComponent && <IconComponent color={chapter.color} />}
        </div>
        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "#F5F5F7",
            margin: 0
          }}
        >
          {chapter.title}
        </h3>
      </div>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "1rem",
          lineHeight: 1.7,
          color: "rgba(245,245,247,0.7)",
          margin: 0
        }}
      >
        {chapter.content}
      </p>
    </motion.div>
  );
}

export default function BehindTheBuild() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end 80%"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="section-padding"
      style={{ position: "relative", zIndex: 10 }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "5rem", textAlign: "center" }}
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
            03 — The Story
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
            Behind the{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8B5CF6, #22D3EE)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Build
            </span>
          </h2>
        </motion.div>

        <div style={{ position: "relative", padding: "2rem 0" }}>
          {/* Animated Connecting Glowing Line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "50%",
              width: 2,
              background: "rgba(255,255,255,0.05)",
              transform: "translateX(-50%)",
              zIndex: 1,
            }}
          >
            <motion.div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "linear-gradient(to bottom, #8B5CF6, #22D3EE, #EC4899)",
                transformOrigin: "top",
                scaleY: smoothProgress,
                boxShadow: "0 0 15px rgba(34,211,238,0.5)",
              }}
            />
          </div>

          {/* Render Story Chapters */}
          {chapters.map((chapter) => (
            <ChapterCard key={chapter.key} chapter={chapter} />
          ))}

          {/* Distinct Finale Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "relative",
              padding: "4rem 2rem",
              borderRadius: "30px",
              background: "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(34,211,238,0.1))",
              border: "1px solid rgba(139,92,246,0.3)",
              boxShadow: "0 0 40px rgba(139,92,246,0.15)",
              maxWidth: 720,
              margin: "2rem auto 0",
              textAlign: "center",
              zIndex: 2,
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
          >
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                fontWeight: 800,
                color: "#F5F5F7",
                margin: "0 0 1rem 0",
                letterSpacing: "-0.02em",
                textShadow: "0 0 20px rgba(255,255,255,0.2)"
              }}
            >
              Still Building.
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.1rem",
                color: "rgba(245,245,247,0.5)",
                letterSpacing: "0.05em",
                margin: 0,
                textTransform: "uppercase"
              }}
            >
              The best version of me is still under development.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
