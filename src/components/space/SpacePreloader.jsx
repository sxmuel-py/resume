import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket } from "lucide-react";

export default function SpacePreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 12;
      });
    }, 55);

    const done = setTimeout(() => {
      onComplete?.();
    }, 820);

    return () => {
      clearInterval(timer);
      clearTimeout(done);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.35 } }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          background:
            "radial-gradient(circle at 50% 45%, rgba(124, 58, 237, 0.24) 0%, #060613 62%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          padding: 24,
        }}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          style={{
            width: 68,
            height: 68,
            borderRadius: 20,
            background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
            boxShadow: "0 0 42px rgba(139, 92, 246, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 34,
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            S
          </span>
          <motion.div
            animate={{ y: [-3, -9, -3], x: [2, 6, 2] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              top: -10,
              right: -12,
              color: "#c4b5fd",
            }}
          >
            <Rocket size={18} />
          </motion.div>
        </motion.div>

        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 12.5,
              color: "#c4b5fd",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Launching Samuel's Space...
          </div>
          <div
            style={{
              width: 180,
              height: 4,
              borderRadius: 999,
              background: "rgba(255,255,255,0.08)",
              overflow: "hidden",
              margin: "0 auto",
            }}
          >
            <motion.div
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "easeOut", duration: 0.12 }}
              style={{
                height: "100%",
                borderRadius: 999,
                background: "linear-gradient(90deg, #a78bfa 0%, #7c3aed 100%)",
              }}
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
