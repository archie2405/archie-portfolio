import { motion } from "framer-motion";
import { Code2, Orbit, Palette, ShieldCheck } from "lucide-react";

const focusAreas = [
  { label: "Build", detail: "Full-stack systems", icon: Code2, color: "#67E8F9" },
  { label: "Secure", detail: "Cybersecurity & networks", icon: ShieldCheck, color: "#A78BFA" },
  { label: "Design", detail: "UI/UX & visual stories", icon: Palette, color: "#F9A8D4" },
];

export default function ProfileSignal() {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          style={{
            width: 52, height: 52, borderRadius: "50%", display: "grid", placeItems: "center",
            color: "#C4B5FD", background: "radial-gradient(circle, rgba(139,92,246,0.3), rgba(34,211,238,0.06))",
            border: "1px solid rgba(167,139,250,0.55)", boxShadow: "0 0 28px rgba(139,92,246,0.28)",
          }}
        >
          <Orbit size={25} strokeWidth={1.5} />
        </motion.div>
        <div>
          <p style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", color: "#C4B5FD", fontSize: "0.68rem", letterSpacing: "0.18em", fontWeight: 700 }}>
            CURRENT SIGNAL
          </p>
          <p style={{ margin: "0.22rem 0 0", fontFamily: "'Inter', sans-serif", color: "rgba(245,245,247,0.48)", fontSize: "0.78rem" }}>
            Engineering ideas into experiences
          </p>
        </div>
      </div>

      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", lineHeight: 1.8, color: "rgba(245,245,247,0.85)", marginBottom: "1.75rem" }}>
        I’m a Computer Engineering student at CHARUSAT blending technical problem-solving with purposeful design. I enjoy turning complex ideas into products that feel clear, secure, and memorable.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "0.65rem" }}>
        {focusAreas.map(({ label, detail, icon: Icon, color }, index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.45 }}
            whileHover={{ y: -5, scale: 1.02 }}
            style={{ padding: "0.85rem 0.7rem", borderRadius: 14, background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <Icon size={18} color={color} strokeWidth={1.8} />
            <p style={{ margin: "0.65rem 0 0.18rem", fontFamily: "'Space Grotesk', sans-serif", color: "#F5F5F7", fontWeight: 600, fontSize: "0.84rem" }}>{label}</p>
            <p style={{ margin: 0, fontFamily: "'Inter', sans-serif", color: "rgba(245,245,247,0.43)", fontSize: "0.66rem", lineHeight: 1.35 }}>{detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
