import { useEffect, useState } from "react";
import "./HelloIntro.css";
import TopDownLetters from "./ui/TopDownLetters";

// Apple-inspired opening greeting: English followed by French.
const GREETINGS = ["Hello", "Bonjour"];

export default function HelloIntro({ onComplete }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    if (index < GREETINGS.length - 1) {
      const timer = setTimeout(() => setIndex((current) => current + 1), 1050);
      return () => clearTimeout(timer);
    }

    const finishTimer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 600);
    }, 1200);
    return () => clearTimeout(finishTimer);
  }, [index, onComplete]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 600);
  };

  if (!visible) return null;

  return (
    <div className={`hello-intro ${exiting ? "hello-intro-exit" : ""}`}>
      <span className="hello-intro-glow" aria-hidden="true" />
      <TopDownLetters
        key={GREETINGS[index]}
        className="hello-letter-effect"
        text={GREETINGS[index]}
        background="transparent"
        color="#F5F5F7"
        fontWeight={700}
        fontSize={82}
        distance={64}
        staggerDelay={2.5}
      />
      <button className="hello-intro-skip" onClick={handleSkip}>Skip</button>
    </div>
  );
}
