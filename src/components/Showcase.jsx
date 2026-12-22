import { motion } from "framer-motion";

export default function Showcase() {
  return (
    <section
      id="showcase"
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
          style={{ marginBottom: "3rem", textAlign: "center" }}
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
            04 — The Visuals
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
            Creative{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8B5CF6, #22D3EE)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Showcase
            </span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "rgba(245,245,247,0.45)",
              maxWidth: 500,
              margin: "1rem auto 0",
              lineHeight: 1.6,
            }}
          >
            A glimpse into my aesthetic—space, nature, and the edits I build behind the scenes.
          </p>
        </motion.div>

        {/* Collage Grid Layout */}
        <div
          className="collage-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gridAutoRows: "minmax(200px, auto)",
            gap: "1rem",
            position: "relative"
          }}
        >
          {/* Main Video Reel (Spans 8 cols, 2 rows) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.5 }}
            style={{
              gridColumn: "span 8",
              gridRow: "span 2",
              borderRadius: "20px",
              overflow: "hidden",
              position: "relative",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.05)",
              minHeight: 400
            }}
          >
            {/* 
              TODO: Add your actual editing reel video here! 
              Replace the src with your own MP4 file from the public folder.
            */}
            <video
              autoPlay
              muted
              loop
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                position: "absolute",
                top: 0,
                left: 0,
                opacity: 0.6
              }}
            >
              {/* <source src="/your-video.mp4" type="video/mp4" /> */}
            </video>
            
            {/* Fallback space background if no video is present */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1000&q=80') center/cover",
                zIndex: -1
              }}
            />

            <div style={{ position: "absolute", bottom: "2rem", left: "2rem", zIndex: 2 }}>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: "#22D3EE", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem", background: "rgba(0,0,0,0.5)", padding: "0.3rem 0.8rem", borderRadius: 20, display: "inline-block", backdropFilter: "blur(5px)" }}>
                Editing Reel
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem", color: "#F5F5F7", margin: 0, textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
                Cinematic Edits
              </h3>
            </div>
          </motion.div>

          {/* Square Image 1 (Spans 4 cols, 1 row) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              gridColumn: "span 4",
              borderRadius: "20px",
              overflow: "hidden",
              position: "relative",
              border: "1px solid rgba(255,255,255,0.05)",
              background: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80') center/cover",
            }}
          >
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }} />
            <div style={{ position: "absolute", bottom: "1rem", left: "1.5rem" }}>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem", color: "#F5F5F7", margin: 0 }}>Deep Space</h3>
            </div>
          </motion.div>

          {/* Square Image 2 (Spans 4 cols, 1 row) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              gridColumn: "span 4",
              borderRadius: "20px",
              overflow: "hidden",
              position: "relative",
              border: "1px solid rgba(255,255,255,0.05)",
              background: "url('https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80') center/cover",
            }}
          >
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }} />
            <div style={{ position: "absolute", bottom: "1rem", left: "1.5rem" }}>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem", color: "#F5F5F7", margin: 0 }}>Orbit</h3>
            </div>
          </motion.div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .collage-grid > div {
            grid-column: span 12 !important;
            min-height: 250px;
          }
        }
      `}} />
    </section>
  );
}
