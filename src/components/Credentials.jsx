import { Award, GraduationCap, Users } from "lucide-react";
import { motion } from "framer-motion";

const certifications = [
  "Google Cloud Skills Boost Certificate",
  "Belkasoft Certification",
  "Fundamentals of Cybersecurity",
  "CCNA Certification",
  "Additional Coursera Certifications",
];

export default function Credentials() {
  return (
    <section id="credentials" className="section-padding" style={{ position: "relative", zIndex: 10 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "2.5rem", textAlign: "center" }}
        >
          <span style={{ color: "#22D3EE", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>Credentials</span>
          <h2 style={{ color: "#F5F5F7", fontSize: "clamp(2rem, 5vw, 3.5rem)", marginTop: "0.75rem", lineHeight: 1.1 }}>
            Learning with <span className="gradient-text">intent</span>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "1.25rem" }}>
          <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="glass-card" style={{ padding: "1.5rem" }}>
            <Award color="#A78BFA" size={24} />
            <h3 style={{ color: "#F5F5F7", margin: "1rem 0 0.85rem", fontSize: "1.15rem" }}>Certifications</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {certifications.map((certificate) => <span className="tag-chip" key={certificate}>{certificate}</span>)}
            </div>
          </motion.article>

          <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="glass-card" style={{ padding: "1.5rem" }}>
            <GraduationCap color="#67E8F9" size={24} />
            <h3 style={{ color: "#F5F5F7", margin: "1rem 0 0.65rem", fontSize: "1.15rem" }}>Education</h3>
            <p style={{ color: "rgba(245,245,247,0.75)", lineHeight: 1.65 }}>B.Tech, Computer Engineering<br />CHARUSAT University · 2024–2028<br /><span style={{ color: "#67E8F9" }}>Focused on building and creative technology</span></p>
            <p style={{ color: "rgba(245,245,247,0.55)", marginTop: "0.75rem", lineHeight: 1.5 }}>Advait Vidyaniketan School, Bharuch · Class XII · 2024</p>
          </motion.article>

          <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="glass-card" style={{ padding: "1.5rem" }}>
            <Users color="#F59E0B" size={24} />
            <h3 style={{ color: "#F5F5F7", margin: "1rem 0 0.65rem", fontSize: "1.15rem" }}>Community</h3>
            <p style={{ color: "#F5F5F7", fontWeight: 600 }}>Social Media Coordinator</p>
            <p style={{ color: "#F59E0B", marginTop: "0.2rem" }}>CyberKavach Club</p>
            <p style={{ color: "rgba(245,245,247,0.55)", marginTop: "0.75rem", lineHeight: 1.5 }}>Supporting club activities and technical events through content creation, video editing, and digital communication.</p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
