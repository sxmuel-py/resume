import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ListMusic,
  ChevronDown,
  Sparkles,
} from "lucide-react";

const PLAYLIST = [
  {
    id: "midnight-orbit",
    title: "Midnight Orbit",
    mood: "Deep Space Lo-Fi",
    duration: "∞",
    intervalMs: 4800,
    wave: "sine",
    filterHz: 950,
    chords: [
      [146.83, 220.0, 277.18, 329.63, 369.99], // Dmaj9
      [123.47, 185.0, 220.0, 277.18, 329.63],  // Bm9
      [196.0, 246.94, 293.66, 369.99, 440.0],  // Gmaj9
      [110.0, 164.81, 220.0, 277.18, 329.63],  // A6/9
    ],
  },
  {
    id: "purple-nebula",
    title: "Purple Nebula",
    mood: "Calm Focus Pad",
    duration: "∞",
    intervalMs: 5600,
    wave: "triangle",
    filterHz: 780,
    chords: [
      [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
      [164.81, 246.94, 293.66, 392.0, 440.0],  // Em9
      [146.83, 220.0, 261.63, 329.63, 392.0],  // Dm9
      [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
    ],
  },
  {
    id: "lagos-late-night",
    title: "Lagos Late Night",
    mood: "Chill Coding Keys",
    duration: "∞",
    intervalMs: 4200,
    wave: "sine",
    filterHz: 1120,
    chords: [
      [110.0, 164.81, 196.0, 246.94, 329.63],  // Am9
      [130.81, 196.0, 246.94, 329.63, 392.0],  // Cmaj9
      [174.61, 220.0, 261.63, 329.63, 349.23], // Fmaj7
      [164.81, 196.0, 246.94, 293.66, 392.0],  // Em7
    ],
  },
  {
    id: "zero-gravity",
    title: "Zero Gravity",
    mood: "Cosmic Drift",
    duration: "∞",
    intervalMs: 6000,
    wave: "sine",
    filterHz: 840,
    chords: [
      [130.81, 196.0, 246.94, 329.63, 392.0],  // Cmaj9
      [146.83, 220.0, 293.66, 349.23, 440.0],  // Dm9
      [196.0, 246.94, 293.66, 392.0, 440.0],   // G6/9
      [164.81, 220.0, 246.94, 329.63, 392.0],  // Em7add11
    ],
  },
];

export default function AmbientMusicPlayer() {
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.55);

  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);

  const currentTrack = PLAYLIST[trackIndex];

  const stopEngine = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const oldCtx = ctxRef.current;
    const oldMaster = masterGainRef.current;
    ctxRef.current = null;
    masterGainRef.current = null;

    if (oldMaster && oldCtx) {
      try {
        const now = oldCtx.currentTime;
        oldMaster.gain.cancelScheduledValues(now);
        oldMaster.gain.setTargetAtTime(0.0001, now, 0.15);
      } catch {
        // ignore
      }
    }
    if (oldCtx) {
      setTimeout(() => {
        try {
          if (oldCtx.state !== "closed") void oldCtx.close();
        } catch {
          // ignore
        }
      }, 350);
    }
  };

  const playChord = (ctx, dest, track, freqs) => {
    const now = ctx.currentTime;
    const durationSec = (track.intervalMs / 1000) + 0.8;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = track.wave;
      osc.frequency.setValueAtTime(freq, now);

      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(freq * 1.003, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(track.filterHz + idx * 120, now);
      filter.Q.setValueAtTime(0.7, now);

      const peak = idx === 0 ? 0.16 : 0.095;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.9);
      gain.gain.setValueAtTime(peak * 0.85, now + durationSec - 1.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.35);

      osc.connect(filter);
      subOsc.connect(filter);
      filter.connect(gain);
      gain.connect(dest);

      osc.start(now);
      subOsc.start(now);
      osc.stop(now + durationSec + 0.4);
      subOsc.stop(now + durationSec + 0.4);
    });

    // Soft cosmic bell shimmer
    const shimmerFreq = freqs[freqs.length - 1] * 2;
    const bell = ctx.createOscillator();
    const bellGain = ctx.createGain();
    bell.type = "sine";
    bell.frequency.setValueAtTime(shimmerFreq, now + 1.1);
    bellGain.gain.setValueAtTime(0.0001, now + 1.1);
    bellGain.gain.exponentialRampToValueAtTime(0.016, now + 1.35);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.1);
    bell.connect(bellGain);
    bellGain.connect(dest);
    bell.start(now + 1.1);
    bell.stop(now + 4.2);
  };

  const startTrackEngine = (index, vol = volume) => {
    stopEngine();
    const track = PLAYLIST[index];
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") void ctx.resume();

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(Math.max(0.02, vol), ctx.currentTime + 0.6);
      master.connect(ctx.destination);

      ctxRef.current = ctx;
      masterGainRef.current = master;
      stepRef.current = 0;

      playChord(ctx, master, track, track.chords[0]);
      timerRef.current = setInterval(() => {
        if (!ctxRef.current || !masterGainRef.current) return;
        stepRef.current = (stepRef.current + 1) % track.chords.length;
        playChord(ctxRef.current, masterGainRef.current, track, track.chords[stepRef.current]);
      }, track.intervalMs);

      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  const togglePlay = () => {
    if (playing) {
      stopEngine();
      setPlaying(false);
    } else {
      startTrackEngine(trackIndex);
    }
  };

  const selectTrack = (idx) => {
    const nextIdx = (idx + PLAYLIST.length) % PLAYLIST.length;
    setTrackIndex(nextIdx);
    startTrackEngine(nextIdx);
  };

  const handleVolumeChange = (nextVol) => {
    setVolume(nextVol);
    if (masterGainRef.current && ctxRef.current) {
      try {
        masterGainRef.current.gain.setTargetAtTime(
          Math.max(0.0001, nextVol),
          ctxRef.current.currentTime,
          0.08
        );
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    return () => stopEngine();
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        right: 20,
        bottom: 20,
        zIndex: 120,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 10,
      }}
    >
      {/* Expanded Clean Playlist Card */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: 300,
              borderRadius: 20,
              background: "linear-gradient(160deg, rgba(18, 16, 42, 0.95) 0%, rgba(9, 8, 22, 0.97) 100%)",
              border: "1px solid rgba(167, 139, 250, 0.32)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65), 0 0 36px rgba(124, 58, 237, 0.2)",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "13px 15px 11px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 8,
                    background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                  }}
                >
                  <Sparkles size={13} />
                </span>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: "#ffffff", lineHeight: 1.15 }}>
                    Space Ambient Playlist
                  </div>
                  <div style={{ fontSize: 10.5, color: "#94a3b8" }}>
                    Zero-copyright · Calm focus
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Minimize playlist"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "none",
                  borderRadius: 8,
                  width: 26,
                  height: 26,
                  color: "#cbd5e1",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <ChevronDown size={15} />
              </button>
            </div>

            {/* Tracklist */}
            <div style={{ padding: "8px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
              {PLAYLIST.map((track, idx) => {
                const isActive = idx === trackIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => selectTrack(idx)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      width: "100%",
                      padding: "8px 10px",
                      borderRadius: 12,
                      background: isActive ? "rgba(139, 92, 246, 0.2)" : "transparent",
                      border: isActive
                        ? "1px solid rgba(167, 139, 250, 0.4)"
                        : "1px solid transparent",
                      color: "#f8fafc",
                      textAlign: "left",
                      cursor: "pointer",
                      transition: "background 0.18s ease",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: isActive ? "#c4b5fd" : "#64748b",
                          width: 16,
                          textAlign: "center",
                        }}
                      >
                        {isActive && playing ? "♫" : `0${idx + 1}`}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 12.5,
                            fontWeight: isActive ? 700 : 500,
                            color: isActive ? "#ffffff" : "#cbd5e1",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {track.title}
                        </div>
                        <div style={{ fontSize: 10.5, color: "#8e8eb2" }}>{track.mood}</div>
                      </div>
                    </div>

                    {isActive && playing && (
                      <span style={{ display: "inline-flex", alignItems: "flex-end", gap: 2, height: 11 }}>
                        <span style={{ width: 2.5, height: 9, borderRadius: 2, background: "#a78bfa", animation: "pulseDot 0.9s ease-in-out infinite" }} />
                        <span style={{ width: 2.5, height: 6, borderRadius: 2, background: "#c4b5fd", animation: "pulseDot 1.1s ease-in-out infinite 0.15s" }} />
                        <span style={{ width: 2.5, height: 10, borderRadius: 2, background: "#a78bfa", animation: "pulseDot 0.85s ease-in-out infinite 0.3s" }} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Transport Controls + Volume */}
            <div
              style={{
                padding: "10px 14px 13px",
                borderTop: "1px solid rgba(255, 255, 255, 0.07)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <button
                  type="button"
                  onClick={() => selectTrack(trackIndex - 1)}
                  aria-label="Previous track"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.06)",
                    border: "none",
                    color: "#e2e8f0",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <SkipBack size={13} />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause music" : "Play music"}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
                    border: "none",
                    color: "#ffffff",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 4px 14px rgba(124, 58, 237, 0.5)",
                  }}
                >
                  {playing ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: 1 }} />}
                </button>
                <button
                  type="button"
                  onClick={() => selectTrack(trackIndex + 1)}
                  aria-label="Next track"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.06)",
                    border: "none",
                    color: "#e2e8f0",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <SkipForward size={13} />
                </button>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1, maxWidth: 112 }}>
                {volume <= 0.02 ? (
                  <VolumeX size={14} style={{ color: "#94a3b8", flexShrink: 0 }} />
                ) : (
                  <Volume2 size={14} style={{ color: "#c4b5fd", flexShrink: 0 }} />
                )}
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                  aria-label="Music volume"
                  style={{ width: "100%", accentColor: "#8b5cf6", cursor: "pointer" }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Playlist Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "6px 8px 6px 10px",
          borderRadius: 999,
          background: playing
            ? "linear-gradient(135deg, rgba(109, 40, 217, 0.92), rgba(49, 24, 110, 0.94))"
            : "rgba(15, 14, 34, 0.9)",
          border: playing
            ? "1px solid rgba(196, 181, 253, 0.6)"
            : "1px solid rgba(139, 92, 246, 0.32)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: playing
            ? "0 10px 30px rgba(124, 58, 237, 0.45)"
            : "0 10px 28px rgba(0, 0, 0, 0.48)",
          color: "#f8fafc",
        }}
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause space music" : "Play space music"}
          style={{
            width: 28,
            height: 28,
            borderRadius: 999,
            background: playing ? "rgba(255,255,255,0.18)" : "rgba(139, 92, 246, 0.28)",
            border: "none",
            color: "#ffffff",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          {playing ? <Pause size={13} /> : <Play size={13} style={{ marginLeft: 1 }} />}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          style={{
            background: "transparent",
            border: "none",
            color: "#f8fafc",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "2px 6px 2px 2px",
            cursor: "pointer",
            fontSize: 12.5,
            fontWeight: 600,
          }}
        >
          <span>{playing ? currentTrack.title : "Space Playlist"}</span>
          <ListMusic size={14} style={{ color: "#c4b5fd" }} />
        </button>
      </div>
    </div>
  );
}
