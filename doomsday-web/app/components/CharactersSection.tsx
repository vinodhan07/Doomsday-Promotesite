"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONFIG } from "../config/siteConfig";

const CHARACTERS = SITE_CONFIG.characters;

const imgVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 28 : -28 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -18 : 18 }),
};

const textVariants = {
  enter: (dir: number) => ({ opacity: 0, y: dir > 0 ? 14 : -14 }),
  center: { opacity: 1, y: 0 },
  exit: (dir: number) => ({ opacity: 0, y: dir > 0 ? -10 : 10 }),
};

export default function CharactersSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const [isMobile, setIsMobile] = useState(false);
  const char = CHARACTERS[index];

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const h = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  const go = useCallback((dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + CHARACTERS.length) % CHARACTERS.length);
  }, []);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => go(1), 2600);
  }, [go]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const goManual = useCallback(
    (dir: number) => {
      go(dir);
      startTimer();
    },
    [go, startTimer]
  );

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goManual(1);
      if (e.key === "ArrowLeft") goManual(-1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [goManual]);

  const useFallbackEmblem = Boolean(imgError[char.id]);
  const portraitEl = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={useFallbackEmblem ? char.emblemSvg : char.img}
      alt={char.name}
      onError={() => setImgError((prev) => ({ ...prev, [char.id]: true }))}
      style={{
        height: useFallbackEmblem ? "58%" : `${Math.round((char.imgScale ?? 0.88) * 100)}%`,
        width: useFallbackEmblem ? "58%" : "auto",
        maxWidth: "100%",
        objectFit: "contain",
        objectPosition: "bottom center",
        display: "block",
        transform: "translateZ(0)",
        willChange: "transform, filter",
        transition: "filter 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
        filter: `drop-shadow(0 0 42px ${char.color}77) drop-shadow(-14px 0 64px ${char.color}44)`,
      }}
    />
  );

  const navDotsEl = (
    <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "0 12px", maxWidth: "100%", overflowX: "auto" }} className="no-scrollbar">
      {CHARACTERS.map((c, i) => (
        <button
          key={c.id}
          onClick={() => {
            setDirection(i > index ? 1 : -1);
            setIndex(i);
            startTimer();
          }}
          aria-label={`View ${c.name}`}
          style={{
            height: 3,
            width: i === index ? 24 : 7,
            flexShrink: 0,
            background: i === index ? char.color : "rgba(255,255,255,0.22)",
            border: "none",
            cursor: "pointer",
            transition: "all 0.25s",
          }}
        />
      ))}
    </div>
  );

  if (isMobile) {
    return (
      <section
        id="characters"
        className="relative overflow-hidden"
        style={{ height: "100vh", background: "var(--void)", display: "flex", flexDirection: "column" }}
      >
        <AnimatePresence>
          <motion.div
            key={`bg-${index}`}
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              background: `radial-gradient(ellipse 100% 60% at 55% 25%, ${char.glow} 0%, transparent 72%)`,
            }}
          />
        </AnimatePresence>

        <div style={{ position: "relative", height: "56%", overflow: "hidden", flexShrink: 0 }}>
          <AnimatePresence>
            <motion.div
              key={`stripe-${index}`}
              className="absolute top-0 right-0 h-full pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                width: "14%",
                clipPath: "polygon(40% 0%, 100% 0%, 100% 100%, 0% 100%)",
                background: `linear-gradient(160deg, ${char.color} 0%, ${char.color}bb 100%)`,
              }}
            />
          </AnimatePresence>

          <div
            className="absolute top-0 inset-x-0 flex items-center justify-between z-20"
            style={{ padding: "18px 20px 0" }}
          >
            <span
              className="font-black select-none"
              style={{ fontSize: 18, color: char.color, fontFamily: "sans-serif", letterSpacing: "0.08em" }}
            >
              {char.category}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`img-${index}`}
              custom={direction}
              variants={imgVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
              }}
            >
              {portraitEl}
            </motion.div>
          </AnimatePresence>
          <div
            style={{
              position: "absolute",
              inset: "auto 0 0 0",
              height: 60,
              background: "linear-gradient(to top, #040608, transparent)",
              pointerEvents: "none",
            }}
          />
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "16px 20px 0",
            background: "var(--void)",
            position: "relative",
            zIndex: 10,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 10,
                color: "rgba(240,242,240,0.4)",
                fontFamily: "sans-serif",
                marginBottom: 4,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
              }}
            >
              {char.realName}
            </p>
            <h2
              style={{
                fontSize: 30,
                fontWeight: 900,
                fontFamily: "sans-serif",
                color: char.color,
                letterSpacing: "-0.01em",
                lineHeight: 1,
                marginBottom: 8,
                textShadow: `0 0 30px ${char.glow}`,
              }}
            >
              {char.name}
            </h2>
            <p
              style={{
                fontSize: 12,
                lineHeight: 1.65,
                color: "rgba(240,242,240,0.5)",
                fontFamily: "sans-serif",
              }}
            >
              {char.desc}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "stretch",
              borderTop: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <button
              onClick={() => goManual(-1)}
              style={{
                flex: 1,
                height: 48,
                background: "rgba(255,255,255,0.05)",
                border: "none",
                color: "rgba(240,242,240,0.75)",
                fontSize: 18,
                cursor: "pointer",
              }}
            >
              ←
            </button>
            <div style={{ display: "flex", alignItems: "center" }}>{navDotsEl}</div>
            <button
              onClick={() => goManual(1)}
              style={{
                flex: 1,
                height: 48,
                background: char.color,
                border: "none",
                color: "#040608",
                fontWeight: 700,
                fontSize: 18,
                cursor: "pointer",
              }}
            >
              →
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="characters"
      className="relative overflow-hidden"
      style={{ height: "100vh", background: "var(--void)" }}
    >
      <AnimatePresence>
        <motion.div
          key={`bg-${index}`}
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          style={{
            background: `radial-gradient(ellipse 62% 82% at 68% 50%, ${char.glow} 0%, transparent 65%)`,
          }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      {/* Far-right diagonal accent stripe */}
      <AnimatePresence>
        <motion.div
          key={`stripe-${index}`}
          className="absolute top-0 right-0 h-full pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            width: "18%",
            clipPath: "polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)",
            background: `linear-gradient(160deg, ${char.color} 0%, ${char.color}aa 100%)`,
          }}
        />
      </AnimatePresence>

      {/* Giant Watermark */}
      <div
        className="absolute pointer-events-none select-none"
        aria-hidden
        style={{
          top: "50%",
          left: "-2%",
          transform: "translateY(-50%)",
          fontSize: "clamp(100px, 20vw, 240px)",
          fontWeight: 900,
          fontFamily: "sans-serif",
          letterSpacing: "-0.04em",
          color: "rgba(255,255,255,0.03)",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        DOOMSDAY
      </div>

      {/* Top label */}
      <div
        className="absolute top-0 inset-x-0 flex items-center justify-between z-20"
        style={{ padding: "clamp(24px, 4vw, 44px) clamp(24px, 5vw, 48px) 0" }}
      >
        <span
          className="font-black tracking-wider select-none"
          style={{
            fontSize: 20,
            color: char.color,
            fontFamily: "sans-serif",
            letterSpacing: "0.14em",
            transition: "color 0.4s",
          }}
        >
          {char.category}
        </span>
        <div className="flex flex-col gap-1.5">
          {[28, 20, 14].map((w) => (
            <div key={w} style={{ width: w, height: 2, background: "rgba(240,242,240,0.5)" }} />
          ))}
        </div>
      </div>

      {/* Portrait */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`img-${index}`}
          custom={direction}
          variants={imgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute pointer-events-none"
          style={{
            top: 0,
            bottom: 0,
            left: "34%",
            right: "14%",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          {portraitEl}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Left Character Info */}
      <div className="absolute z-20" style={{ bottom: 88, left: 48, maxWidth: 420 }}>
        <AnimatePresence mode="wait">
          <motion.p
            key={`crumb-${index}`}
            custom={direction}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35 }}
            className="mb-3 text-xs uppercase"
            style={{ color: "rgba(240,242,240,0.45)", fontFamily: "sans-serif", letterSpacing: "0.25em" }}
          >
            {char.realName} ·{" "}
            <span style={{ color: char.color, fontWeight: 700 }}>{char.actor}</span>
          </motion.p>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.h2
            key={`name-${index}`}
            custom={direction}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, delay: 0.04 }}
            style={{
              fontSize: "clamp(32px, 4.4vw, 58px)",
              fontWeight: 900,
              fontFamily: "sans-serif",
              color: char.color,
              letterSpacing: "-0.02em",
              lineHeight: 1,
              marginBottom: 14,
              textShadow: `0 0 40px ${char.glow}`,
              transition: "color 0.4s",
            }}
          >
            {char.name}
          </motion.h2>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.p
            key={`desc-${index}`}
            custom={direction}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, delay: 0.08 }}
            style={{
              fontSize: 13,
              lineHeight: 1.85,
              color: "rgba(240,242,240,0.5)",
              fontFamily: "sans-serif",
            }}
          >
            {char.desc}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation Arrows */}
      <div
        className="absolute z-20"
        style={{
          bottom: 0,
          left: "34%",
          right: "14%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "stretch",
        }}
      >
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => goManual(-1)}
          style={{
            width: 80,
            height: 56,
            background: "rgba(255,255,255,0.06)",
            border: "none",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(240,242,240,0.8)",
            fontSize: 18,
            cursor: "pointer",
            backdropFilter: "blur(12px)",
          }}
        >
          ←
        </motion.button>
        {navDotsEl}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => goManual(1)}
          style={{
            width: 80,
            height: 56,
            background: char.color,
            border: "none",
            color: "#040608",
            fontWeight: 700,
            fontSize: 18,
            cursor: "pointer",
            transition: "background 0.4s",
          }}
        >
          →
        </motion.button>
      </div>

      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#040608] to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#040608] to-transparent pointer-events-none z-10" />
    </section>
  );
}
