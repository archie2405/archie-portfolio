import { useEffect, useRef, useState } from "react";

const FEATURED_START = 108;
const FEATURED_END = 140;

export default function PortfolioMusic() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const playMainPart = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.8;
    if (audio.currentTime < FEATURED_START || audio.currentTime >= FEATURED_END) {
      audio.currentTime = FEATURED_START;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) playMainPart();
    else audio.pause();
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const syncState = () => setPlaying(!audio.paused);
    const loopMainPart = () => {
      if (audio.currentTime >= FEATURED_END) audio.currentTime = FEATURED_START;
    };
    audio.addEventListener("play", syncState);
    audio.addEventListener("pause", syncState);
    audio.addEventListener("timeupdate", loopMainPart);
    audio.addEventListener("loadedmetadata", playMainPart, { once: true });

    // Browsers that block audible autoplay will allow this first user gesture.
    window.addEventListener("pointerdown", playMainPart, { once: true });

    if (audio.readyState >= 1) playMainPart();

    return () => {
      audio.pause();
      audio.removeEventListener("play", syncState);
      audio.removeEventListener("pause", syncState);
      audio.removeEventListener("timeupdate", loopMainPart);
      audio.removeEventListener("loadedmetadata", playMainPart);
      window.removeEventListener("pointerdown", playMainPart);
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} preload="auto">
        <source src={`${import.meta.env.BASE_URL}mindset-runaway.m4a`} type="audio/mp4" />
      </audio>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Sound off" : "Sound on"}
        style={{
          position: "fixed",
          right: "1.5rem",
          bottom: "1.5rem",
          zIndex: 200,
          padding: "0.7rem 1rem",
          borderRadius: "999px",
          border: "1px solid rgba(103,232,249,0.45)",
          background: playing ? "rgba(34,211,238,0.18)" : "rgba(5,5,10,0.8)",
          color: "#F5F5F7",
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: "0.72rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          cursor: "pointer",
          boxShadow: playing ? "0 0 24px rgba(34,211,238,0.28)" : "none",
        }}
      >
        {playing ? "Sound Off" : "Sound On"}
      </button>
    </>
  );
}
