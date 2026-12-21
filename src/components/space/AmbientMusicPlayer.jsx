import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";

// Calm, zero-copyright generative ambient space progression (Dmaj9 -> Bm9 -> Gmaj7 -> A6)
const CHORDS = [
  [146.83, 220.0, 277.18, 329.63, 369.99], // Dmaj9
  [123.47, 185.0, 220.0, 277.18, 329.63],  // Bm9
  [196.0, 246.94, 293.66, 369.99, 440.0],  // Gmaj9
  [110.0, 164.81, 220.0, 277.18, 329.63],  // A6/9
];

export default function AmbientMusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);

  const stopAudio = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      try {
        const now = ctxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.25);
      } catch {
        // ignore
      }
    }
    setTimeout(() => {
      if (ctxRef.current) {
        try {
          void ctxRef.current.close();
        } catch {
          // ignore
        }
        ctxRef.current = null;
        masterGainRef.current = null;
      }
    }, 600);
  };

  const playChord = (ctx, dest, freqs, durationSec = 5.4) => {
    const now = ctx.currentTime;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      subOsc.type = "triangle";
      subOsc.frequency.setValueAtTime(freq * 1.003, now); // gentle warm detune chorus

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900 + idx * 140, now);
      filter.Q.setValueAtTime(0.7, now);

      const peak = idx === 0 ? 0.085 : 0.048;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 1.5);
      gain.gain.setValueAtTime(peak * 0.85, now + durationSec - 1.6);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.4);

      osc.connect(filter);
      subOsc.connect(filter);
      filter.connect(gain);
      gain.connect(dest);

      osc.start(now);
      subOsc.start(now);
      osc.stop(now + durationSec + 0.5);
      subOsc.stop(now + durationSec + 0.5);
    });

    // Soft cosmic bell shimmer note
    const shimmerFreq = freqs[freqs.length - 1] * 2;
    const bell = ctx.createOscillator();
    const bellGain = ctx.createGain();
    bell.type = "sine";
    bell.frequency.setValueAtTime(shimmerFreq, now + 1.2);
    bellGain.gain.setValueAtTime(0.0001, now + 1.2);
    bellGain.gain.exponentialRampToValueAtTime(0.018, now + 1.45);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);
    bell.connect(bellGain);
    bellGain.connect(dest);
    bell.start(now + 1.2);
    bell.stop(now + 4.5);
  };

  const toggleMusic = () => {
    if (playing) {
      stopAudio();
      setPlaying(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") void ctx.resume();

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 0.8);
      master.connect(ctx.destination);

      ctxRef.current = ctx;
      masterGainRef.current = master;
      stepRef.current = 0;

      playChord(ctx, master, CHORDS[0]);
      timerRef.current = setInterval(() => {
        if (!ctxRef.current || !masterGainRef.current) return;
        stepRef.current = (stepRef.current + 1) % CHORDS.length;
        playChord(ctxRef.current, masterGainRef.current, CHORDS[stepRef.current]);
      }, 4800);

      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={playing ? "Mute calm space ambient music" : "Play calm space ambient music"}
      title={playing ? "Mute ambient space music" : "Play calm ambient space music"}
      style={{
        position: "fixed",
        right: 20,
        bottom: 20,
        zIndex: 120,
        display: "inline-flex",
        alignItems: "center",
        gap: 9,
        padding: "10px 15px",
        borderRadius: 999,
        background: playing
          ? "linear-gradient(135deg, rgba(124, 58, 237, 0.92), rgba(76, 29, 149, 0.92))"
          : "rgba(15, 14, 34, 0.86)",
        border: playing
          ? "1px solid rgba(196, 181, 253, 0.65)"
          : "1px solid rgba(139, 92, 246, 0.3)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        boxShadow: playing
          ? "0 10px 30px rgba(124, 58, 237, 0.48)"
          : "0 10px 28px rgba(0, 0, 0, 0.45)",
        color: "#f8fafc",
        fontSize: 12.5,
        fontWeight: 600,
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
    >
      {playing ? <Volume2 size={15} /> : <VolumeX size={15} style={{ color: "#a78bfa" }} />}
      <span>{playing ? "Space Ambient" : "Calm Music"}</span>
      {playing ? (
        <span style={{ display: "inline-flex", alignItems: "flex-end", gap: 2, height: 12 }}>
          <span
            style={{
              width: 2.5,
              height: 10,
              borderRadius: 2,
              background: "#e9d5ff",
              animation: "pulseDot 0.9s ease-in-out infinite",
            }}
          />
          <span
            style={{
              width: 2.5,
              height: 6,
              borderRadius: 2,
              background: "#c4b5fd",
              animation: "pulseDot 1.1s ease-in-out infinite 0.15s",
            }}
          />
          <span
            style={{
              width: 2.5,
              height: 11,
              borderRadius: 2,
              background: "#e9d5ff",
              animation: "pulseDot 0.85s ease-in-out infinite 0.3s",
            }}
          />
        </span>
      ) : (
        <Music size={13} style={{ color: "#a1a1c2" }} />
      )}
    </button>
  );
}
