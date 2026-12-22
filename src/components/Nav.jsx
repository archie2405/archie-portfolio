import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills"   },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact",  href: "#contact"  },
];

// ─── Sun / Moon SVG icons ─────────────────────────────────────────
function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1"  x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22"   x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1"  y1="12" x2="3"  y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

export default function Nav({ theme, onToggleTheme }) {
  const [scrolled,       setScrolled]       = useState(false);
  const [activeSection,  setActiveSection]  = useState("");
  const [menuOpen,       setMenuOpen]       = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const observers  = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  const isDark = theme === "dark";

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position:      "fixed",
        top:           0,
        left:          0,
        right:         0,
        zIndex:        100,
        transition:    "all 0.4s ease",
        background:    scrolled
          ? isDark ? "rgba(5,5,10,0.85)"  : "rgba(248,248,255,0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom:   scrolled
          ? isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)"
          : "none",
      }}
    >
      <div
        className="nav-inner"
        style={{
          maxWidth:       1280,
          margin:         "0 auto",
          padding:        "0 1.5rem",
          height:         72,
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{
            fontFamily:           "'Space Grotesk', sans-serif",
            fontWeight:           700,
            fontSize:             "1.25rem",
            letterSpacing:        "-0.02em",
            background:           "linear-gradient(135deg, #8B5CF6, #22D3EE)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor:  "transparent",
            backgroundClip:       "text",
            textDecoration:       "none",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #8B5CF6, #22D3EE)",
              boxShadow: "0 0 12px #22D3EE",
            }}
          />
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "0.25rem", alignItems: "center" }} className="hidden md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.label}
                href={link.href}
                className="nav-link"
                onClick={(e) => handleNavClick(e, link.href)}
                style={{
                  display:        "inline-flex",
                  alignItems:     "center",
                  gap:            "0.35rem",
                  padding:        "0.4rem 0.9rem",
                  borderRadius:   "9999px",
                  fontFamily:     "'Space Grotesk', sans-serif",
                  fontWeight:     500,
                  fontSize:       "0.875rem",
                  letterSpacing:  "0.01em",
                  textDecoration: "none",
                  color:          isActive
                    ? "#fff"
                    : isDark ? "rgba(245,245,247,0.65)" : "rgba(15,15,30,0.65)",
                  background:     isActive ? "rgba(139,92,246,0.15)" : "transparent",
                  border:         isActive ? "1px solid rgba(139,92,246,0.3)" : "1px solid transparent",
                  transition:     "all 0.25s ease",
                }}
              >
                {isActive && (
                  <span
                    style={{
                      width:     5,
                      height:    5,
                      borderRadius: "50%",
                      background:  "#8B5CF6",
                      display:     "inline-block",
                      boxShadow:   "0 0 6px #8B5CF6",
                    }}
                  />
                )}
                {link.label}
              </a>
            );
          })}

          {/* Theme toggle */}
          <motion.button
            onClick={onToggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            style={{
              width:          36,
              height:         36,
              borderRadius:   "50%",
              background:     isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
              border:         isDark ? "1px solid rgba(255,255,255,0.12)" : "1px solid rgba(0,0,0,0.12)",
              cursor:         "pointer",
              display:        "flex",
              alignItems:     "center",
              justifyContent: "center",
              marginLeft:     "0.25rem",
              color:          isDark ? "#F5F5F7" : "#0F0F1E",
              transition:     "background 0.3s ease, border-color 0.3s ease",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={theme}
                initial={{ rotate: -30, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0,   opacity: 1, scale: 1   }}
                exit={{    rotate:  30, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.25 }}
              >
                {isDark ? <SunIcon /> : <MoonIcon />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="btn-primary"
            style={{ marginLeft: "0.5rem", padding: "0.45rem 1.25rem", fontSize: "0.875rem" }}
          >
            <span>Let's Build</span>
          </a>
        </div>

        {/* Mobile controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }} className="md:hidden">
          {/* Theme toggle mobile */}
          <button
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            style={{
              width:          32,
              height:         32,
              borderRadius:   "50%",
              background:     "rgba(255,255,255,0.06)",
              border:         "1px solid rgba(255,255,255,0.1)",
              cursor:         "pointer",
              display:        "flex",
              alignItems:     "center",
              justifyContent: "center",
              color:          "#F5F5F7",
            }}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background:   "none",
              border:       "none",
              cursor:       "pointer",
              padding:      "0.5rem",
              display:      "flex",
              flexDirection:"column",
              gap:           5,
            }}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={
                  menuOpen
                    ? i === 0 ? { rotate: 45, y: 7 }
                    : i === 1 ? { opacity: 0 }
                    : { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
                style={{
                  display:      "block",
                  width:        22,
                  height:       2,
                  background:   isDark ? "#F5F5F7" : "#0F0F1E",
                  borderRadius: 2,
                }}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{    opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              background:   isDark ? "rgba(5,5,10,0.95)" : "rgba(248,248,255,0.95)",
              backdropFilter: "blur(20px)",
              borderBottom:   isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)",
              padding:       "1rem 1.5rem 1.5rem",
              display:       "flex",
              flexDirection: "column",
              gap:           "0.25rem",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link"
                onClick={(e) => handleNavClick(e, link.href)}
                style={{
                  display:        "block",
                  padding:        "0.75rem 1rem",
                  fontFamily:     "'Space Grotesk', sans-serif",
                  fontWeight:     500,
                  fontSize:       "1rem",
                  textDecoration: "none",
                  color:          isDark ? "rgba(245,245,247,0.85)" : "rgba(15,15,30,0.85)",
                  borderRadius:   8,
                  transition:     "background 0.2s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
