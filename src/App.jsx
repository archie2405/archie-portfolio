import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

import { useLenis }         from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";

import VideoBackground from "./components/VideoBackground";
import Cursor          from "./components/Cursor";
import Loader          from "./components/Loader";
import HelloIntro      from "./components/HelloIntro";
import Nav             from "./components/Nav";
import Hero            from "./components/Hero";
import About           from "./components/About";
import WhatIDo         from "./components/WhatIDo";
import Projects        from "./components/Projects";
import Motto           from "./components/Motto";
import Skills          from "./components/Skills";
import BehindTheBuild  from "./components/BehindTheBuild";
import Contact         from "./components/Contact";
import PortfolioMusic  from "./components/PortfolioMusic";
import LiveActivity    from "./components/LiveActivity";
import Credentials     from "./components/Credentials";
import SkillsInAction  from "./components/SkillsInAction";
import CreativeStudio  from "./components/CreativeStudio";

// ─── Session flag: show Hello intro only once per session ─────────
export default function App() {
  // ── Theme state (persisted to localStorage) ────────────────────
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("portfolio_theme") || "dark"; }
    catch { return "dark"; }
  });

  // ── Show Hello intro ONCE per session, skip if reduced motion ────
  const prefersReduced = useReducedMotion();
  const [showHello, setShowHello] = useState(!prefersReduced);
  const [loading,     setLoading]     = useState(true);
  const [heroVisible, setHeroVisible] = useState(false);

  useLenis();

  // ── Scroll tracking for 3-D parallax ──────────────────────────
  // ── Skip loader if reduced motion ──────────────────────────────
  useEffect(() => {
    if (prefersReduced) {
      setLoading(false);
      setHeroVisible(true);
    }
  }, [prefersReduced]);

  // ── Apply theme class to <html> and persist ────────────────────
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("portfolio_theme", theme); } catch {}
  }, [theme]);

  const toggleTheme = () =>
    setTheme((t) => (t === "dark" ? "light" : "dark"));

  // ── After Hello intro completes, persist flag and show loader ───
  const handleHelloComplete = () => {
    setShowHello(false);
  };

  const handleLoaderComplete = () => {
    setLoading(false);
    setTimeout(() => setHeroVisible(true), 100);
  };

  return (
    <>
      {/* Custom cursor — desktop only */}
      <Cursor />

      {/* Fixed 3D space background */}
      <VideoBackground />

      {/* Subtle film-grain noise */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* ── Step 1: Apple Hello intro (once per session, under 3s) ─ */}
      <AnimatePresence>
        {showHello && (
          <HelloIntro onComplete={handleHelloComplete} />
        )}
      </AnimatePresence>

      {/* ── Step 2: Warp loader ─────────────────────────────────── */}
      {!showHello && (
        <AnimatePresence>
          {loading && !prefersReduced && (
            <Loader onComplete={handleLoaderComplete} />
          )}
        </AnimatePresence>
      )}

      {/* ── Step 3: Main portfolio ──────────────────────────────── */}
      {!showHello && !loading && (
        <>
          <Nav theme={theme} onToggleTheme={toggleTheme} />
          <main style={{ position: "relative", zIndex: 10 }}>
            <Hero visible={heroVisible} />
            <About />
            <WhatIDo />
            <SkillsInAction />
            <CreativeStudio />
            <Projects />
            <Motto />
            <Skills />
            <Credentials />
            <LiveActivity />
            <BehindTheBuild />
            <Contact />
          </main>
          <PortfolioMusic />

        </>
      )}
    </>
  );
}
