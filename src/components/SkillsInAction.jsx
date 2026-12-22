import { motion } from "framer-motion";
import { Brush, Code2, ShieldCheck, Sparkles } from "lucide-react";
import { AnimatedShinyText } from "./ui/AnimatedShinyText";

const workAreas = [
  {
    icon: ShieldCheck,
    title: "Security-focused builds",
    description: "AI Cybersecurity Assistant and Threat Detector projects built around practical cybersecurity information and threat-review workflows.",
    tags: ["Cybersecurity", "Threat Detection", "Wireshark"],
    color: "#F59E0B",
  },
  {
    icon: Code2,
    title: "Full-stack products",
    description: "RetailIQ, DayFlow, and an Employee Management System demonstrate product workflows, organization, and REST API-focused development.",
    tags: ["Python", "C++", "REST APIs"],
    color: "#22D3EE",
  },
  {
    icon: Brush,
    title: "UI/UX and Canva design",
    description: "Professional Canva work for UI/UX concepts, posters, social content, and visual systems that make information easier to understand.",
    tags: ["Canva", "UI/UX", "Poster Design"],
    color: "#EC4899",
  },
  {
    icon: Sparkles,
    title: "Creative communication",
    description: "Content creation, video editing, and digital marketing support technical projects with a clear story and strong presentation.",
    tags: ["Content Creation", "Video Editing", "Digital Marketing"],
    color: "#A78BFA",
  },
];

export default function SkillsInAction() {
  return (
    <section id="work-in-action" className="section-padding" style={{ position: "relative", zIndex: 10 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <span style={{ color: "#A78BFA", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>Skills in action</span>
          <AnimatedShinyText
            text="Work that connects ideas to outcomes."
            hoverEffect
            textClassName="skills-work-heading"
            style={{ marginTop: "0.75rem" }}
          />
          <p style={{ maxWidth: 640, margin: "1rem auto 0", color: "rgba(245,245,247,0.58)", lineHeight: 1.65 }}>
            A mix of technical problem-solving and visual craft - built for products, communities, and clear digital experiences.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: "1.25rem" }}>
          {workAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.article
                key={area.title}
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.22 } }}
                className="glass-card skills-work-card"
                style={{ padding: "1.5rem", borderColor: `${area.color}25`, overflow: "hidden", position: "relative" }}
              >
                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.12 }}
                  transition={{ duration: 0.45 }}
                  style={{ width: 46, height: 46, display: "grid", placeItems: "center", borderRadius: 14, background: `${area.color}18`, color: area.color, marginBottom: "1.25rem" }}
                >
                  <Icon size={23} />
                </motion.div>
                <h3 style={{ color: "#F5F5F7", fontSize: "1.15rem", marginBottom: "0.7rem" }}>{area.title}</h3>
                <p style={{ color: "rgba(245,245,247,0.6)", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "1.25rem" }}>{area.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {area.tags.map((tag) => <span className="tag-chip" key={tag} style={{ borderColor: `${area.color}40`, color: area.color }}>{tag}</span>)}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
