import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";

const MUSIC_STATE_KEY = "portfolio_music_playing";

// ─── Aesthetic Ambient Synthesizer (Fallback Web Audio Synthesizer) ──
function createAestheticTrack(ctx) {
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(ctx.destination);

  const nodes = [];

  // Ambient Pad Layers (Fmaj7 -> Am -> C -> G)
  const padFreqs = [174.61, 220, 261.63, 329.63, 440];
  padFreqs.forEach((freq, i) => {
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    const filt = ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.value = freq;

    filt.type = "lowpass";
    filt.frequency.value = 900;
    filt.Q.value = 1.2;

    gain.gain.value = 0.15;

    const lfo  = ctx.createOscillator();
    const lfoG = ctx.createGain();
    lfo.frequency.value = 0.12 + i * 0.03;
    lfoG.gain.value = freq * 0.008;
    lfo.connect(lfoG);
    lfoG.connect(osc.frequency);
    lfo.start();

    osc.connect(filt);
    filt.connect(gain);
    gain.connect(masterGain);
    osc.start();
    nodes.push(osc, lfo);
  });

  // Sub bass
  const bass = ctx.createOscillator();
  const bassG = ctx.createGain();
  bass.type = "sine";
  bass.frequency.value = 43.65;
  bassG.gain.value = 0.22;
  bass.connect(bassG);
  bassG.connect(masterGain);
  bass.start();
  nodes.push(bass);

  // Arpeggio Melody
  const melodyNotes = [440, 440, 440, 440, 349.23, 349.23, 329.63, 329.63];
  let noteIndex = 0;
  let melodyInterval = null;

  function playMelodyNote() {
    if (!ctx || ctx.state === "closed") return;
    const freq = melodyNotes[noteIndex % melodyNotes.length];
    noteIndex++;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filt = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.value = freq;

    filt.type = "lowpass";
    filt.frequency.value = 2200;

    const t = ctx.currentTime;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.9);

    osc.connect(filt);
    filt.connect(gain);
    gain.connect(masterGain);

    osc.start(t);
    osc.stop(t + 0.95);
  }

  melodyInterval = setInterval(playMelodyNote, 600);

  // Reverb
  function makeImpulse(dur = 3, decay = 2) {
    const len = ctx.sampleRate * dur;
    const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = impulse.getChannelData(c);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return impulse;
  }
  const convolver = ctx.createConvolver();
  convolver.buffer = makeImpulse(3.5, 2);
  const reverbGain = ctx.createGain();
  reverbGain.gain.value = 0.5;
  masterGain.connect(convolver);
  convolver.connect(reverbGain);
  reverbGain.connect(ctx.destination);

  return { masterGain, nodes, melodyInterval };
}

// ─── Sound Wave Bars (Playing Icon) ──────────────────────────────
function SoundWaveIcon({ playing }) {
  if (!playing) {
    // Speaker Muted Icon
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <line x1="23" y1="9" x2="17" y2="15" />
        <line x1="17" y1="9" x2="23" y2="15" />
      </svg>
    );
  }

  // Speaker Active with Sound Wave Bars
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2.5, height: 16 }}>
      {[0.6, 1, 0.75, 0.9, 0.5].map((h, i) => (
        <motion.div
          key={i}
          animate={{ scaleY: [h, 1, h * 0.4, 1, h] }}
          transition={{ duration: 0.6 + i * 0.12, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 3,
            height: 14,
            borderRadius: 2,
            background: "linear-gradient(180deg, #22D3EE, #8B5CF6)",
            transformOrigin: "bottom center",
          }}
        />
      ))}
    </div>
  );
}

// ─── Floating Icon-Only Audio Toggle ────────────────────────────────
export default function MusicPlayer() {
  // Off/muted by default on page load; restored from sessionStorage if active
  const [playing, setPlaying] = useState(() => {
    try {
      return sessionStorage.getItem(MUSIC_STATE_KEY) === "true";
    } catch {
      return false;
    }
  });

  const audioElementRef = useRef(null);
  const ctxRef = useRef(null);
  const trackRef = useRef(null);

  // Sync state with sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(MUSIC_STATE_KEY, playing ? "true" : "false");
    } catch {}
  }, [playing]);

  // Web Audio synth initializer
  const initSynth = useCallback(() => {
    if (!ctxRef.current) {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctxRef.current = ctx;
      trackRef.current = createAestheticTrack(ctx);
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
  }, []);

  const startAudio = useCallback(() => {
    // 1. Try playing local HTML5 Audio element first if available
    const audioEl = audioElementRef.current;
    if (audioEl) {
      audioEl.play().then(() => {
        setPlaying(true);
        return;
      }).catch(() => {
        // 2. Fallback to Web Audio synthesizer
        initSynth();
        const ctx = ctxRef.current;
        const gain = trackRef.current?.masterGain?.gain;
        if (ctx && gain) {
          if (ctx.state === "suspended") ctx.resume();
          gain.cancelScheduledValues(ctx.currentTime);
          gain.setValueAtTime(gain.value, ctx.currentTime);
          gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.5);
        }
        setPlaying(true);
      });
    } else {
      initSynth();
      const ctx = ctxRef.current;
      const gain = trackRef.current?.masterGain?.gain;
      if (ctx && gain) {
        if (ctx.state === "suspended") ctx.resume();
        gain.cancelScheduledValues(ctx.currentTime);
        gain.setValueAtTime(gain.value, ctx.currentTime);
        gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.5);
      }
      setPlaying(true);
    }
  }, [initSynth]);

  const pauseAudio = useCallback(() => {
    const audioEl = audioElementRef.current;
    if (audioEl) {
      audioEl.pause();
    }
    const ctx = ctxRef.current;
    const gain = trackRef.current?.masterGain?.gain;
    if (ctx && gain) {
      gain.cancelScheduledValues(ctx.currentTime);
      gain.setValueAtTime(gain.value, ctx.currentTime);
      gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    }
    setPlaying(false);
  }, []);

  const toggle = useCallback((e) => {
    e?.stopPropagation();
    if (playing) {
      pauseAudio();
    } else {
      startAudio();
    }
  }, [playing, startAudio, pauseAudio]);

  // Resume audio if sessionStorage was set to playing
  useEffect(() => {
    if (playing) {
      startAudio();
    }
  }, []); // Run once on mount

  // Cleanup
  useEffect(() => {
    return () => {
      if (trackRef.current?.melodyInterval) clearInterval(trackRef.current.melodyInterval);
      trackRef.current?.nodes?.forEach((n) => { try { n.stop(); } catch {} });
      ctxRef.current?.close();
    };
  }, []);

  return (
    <>
      {/* Background HTML5 Audio element for user-provided MP3 files */}
      <audio
        ref={audioElementRef}
        loop
        preload="auto"
      >
        <source src={`${import.meta.env.BASE_URL}background-music.mp3`} type="audio/mpeg" />
        <source src={`${import.meta.env.BASE_URL}ambient.mp3`} type="audio/mpeg" />
      </audio>

      {/* Small floating icon-only control in bottom-right corner */}
      <motion.button
        onClick={toggle}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        aria-label={playing ? "Mute background music" : "Play background music"}
        style={{
          position: "fixed",
          bottom: "1.5rem",
          right: "1.5rem",
          zIndex: 200,
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: playing
            ? "rgba(139,92,246,0.25)"
            : "rgba(5,5,10,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: playing
            ? "1px solid rgba(34,211,238,0.6)"
            : "1px solid rgba(139,92,246,0.3)",
          boxShadow: playing
            ? "0 0 25px rgba(34,211,238,0.4), 0 6px 20px rgba(0,0,0,0.4)"
            : "0 6px 20px rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
      >
        <SoundWaveIcon playing={playing} />
      </motion.button>
    </>
  );
}
