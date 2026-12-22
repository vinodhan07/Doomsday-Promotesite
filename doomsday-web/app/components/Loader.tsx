"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loader() {
  const [phase, setPhase] = useState<"hold" | "split" | "done">("hold");

  useEffect(() => {
    // Hold ~3.5 seconds with swirling emerald fog & Doom emerging behind MARVEL STUDIOS
    const t1 = setTimeout(() => setPhase("split"), 3500);
    const t2 = setTimeout(() => setPhase("done"), 4650);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  const splitting = phase === "split";

  const sceneContent = (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        background: "#030604",
        overflow: "hidden",
      }}
    >
      {/* Upright hooded Doctor Doom backdrop slowly emerging through fog */}
      <motion.img
        src="/logo/loader-doom-bg.jpg"
        alt=""
        initial={{ opacity: 0.18, scale: 1.08 }}
        animate={{ opacity: 0.78, scale: 1.0 }}
        transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
          filter: "contrast(1.08) brightness(0.9)",
        }}
      />

      {/* Swirling green fog layers behind logo */}
      <motion.div
        initial={{ opacity: 0, x: "-12%" }}
        animate={{ opacity: [0.25, 0.58, 0.42], x: [" -10%", "8%", "-4%"] }}
        transition={{ duration: 4.5, ease: "easeInOut" }}
        style={{
          position: "absolute",
          inset: "-10%",
          background:
            "radial-gradient(ellipse 55% 45% at 35% 58%, rgba(34,197,94,0.42) 0%, transparent 65%), radial-gradient(ellipse 50% 40% at 68% 46%, rgba(16,185,129,0.34) 0%, transparent 62%)",
          filter: "blur(55px)",
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />

      {/* Deep cinematic vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(3,6,4,0.18) 0%, rgba(3,6,4,0.88) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Official MARVEL STUDIOS Logo (no mask above it) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          userSelect: "none",
        }}
      >
        <motion.img
          src="/logo/marvel-studios-logo.png"
          alt="Marvel Studios"
          initial={{ opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: "clamp(240px, 42vw, 520px)",
            height: "auto",
            objectFit: "contain",
            filter:
              "drop-shadow(0 0 32px rgba(0,0,0,0.9)) drop-shadow(0 0 28px rgba(34,197,94,0.35))",
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 0.85, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          style={{
            marginTop: "clamp(14px, 2vw, 22px)",
            fontFamily: "sans-serif",
            fontSize: "clamp(10px, 1.3vw, 14px)",
            fontWeight: 700,
            letterSpacing: "0.58em",
            textTransform: "uppercase",
            color: "rgba(240,245,240,0.88)",
            textIndent: "0.58em",
            textShadow: "0 2px 16px rgba(0,0,0,0.9)",
          }}
        >
          Presents
        </motion.p>

        {/* Loading bar */}
        <div
          style={{
            marginTop: 22,
            width: "clamp(180px, 26vw, 320px)",
            height: 2,
            background: "rgba(255,255,255,0.14)",
            overflow: "hidden",
          }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 3.15, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: "100%",
              width: "100%",
              transformOrigin: "left",
              background: "linear-gradient(90deg, #e23636 0%, #22c55e 100%)",
              boxShadow: "0 0 14px rgba(34,197,94,0.9)",
            }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none" }}>
      {/* LEFT HALF — splits Doom backdrop + fog + Marvel Studios logo together */}
      <motion.div
        animate={{ x: splitting ? "-100%" : "0%" }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "50vw",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, width: "100vw", height: "100vh" }}>
          {sceneContent}
        </div>
      </motion.div>

      {/* RIGHT HALF */}
      <motion.div
        animate={{ x: splitting ? "100%" : "0%" }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "50vw",
          width: "50vw",
          overflow: "hidden",
        }}
      >
        <div
          style={{ position: "absolute", top: 0, left: "-50vw", width: "100vw", height: "100vh" }}
        >
          {sceneContent}
        </div>
      </motion.div>

      {/* Center seam glow flashes briefly just before parting */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: splitting ? [0, 0.9, 0] : 0 }}
        transition={{ duration: 0.45 }}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "50%",
          width: 2,
          background:
            "linear-gradient(180deg, transparent, #22c55e 30%, #e23636 70%, transparent)",
          boxShadow: "0 0 24px rgba(34,197,94,0.8)",
        }}
      />
    </div>
  );
}
