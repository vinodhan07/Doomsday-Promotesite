"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SITE_CONFIG, type PowerItem } from "../config/siteConfig";

const ACCENTS = [
  "#22c55e",
  "#38bdf8",
  "#ef4444",
  "#f59e0b",
  "#4ade80",
  "#a855f7",
  "#eab308",
  "#f97316",
  "#ec4899",
];

function InteractivePowerCard({ p, i, inView }: { p: PowerItem; i: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  const accent = ACCENTS[i % ACCENTS.length];

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false })}
      className="flex-shrink-0 cursor-pointer"
      style={{
        scrollSnapAlign: "start",
        width: "clamp(270px, 28vw, 355px)",
        perspective: 900,
      }}
    >
      <motion.div
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          y: tilt.hovered ? -8 : 0,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "34px 30px",
          border: `1px solid ${tilt.hovered ? `${accent}66` : "rgba(255,255,255,0.08)"}`,
          background: tilt.hovered ? "rgba(12,18,15,0.9)" : "rgba(255,255,255,0.025)",
          boxShadow: tilt.hovered
            ? `0 22px 50px rgba(0,0,0,0.55), 0 0 36px ${accent}22`
            : "0 10px 28px rgba(0,0,0,0.28)",
          transformStyle: "preserve-3d",
          transition: "border-color 0.25s, background 0.25s, box-shadow 0.25s",
        }}
      >
        {/* Top glowing edge */}
        <div
          style={{
            position: "absolute",
            inset: "0 0 auto 0",
            height: 2,
            background: `linear-gradient(90deg, ${accent}, transparent)`,
            opacity: tilt.hovered ? 1 : 0.65,
          }}
        />

        {/* Interactive mouse-follow spotlight */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: tilt.hovered ? 1 : 0,
            transition: "opacity 0.25s",
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, ${accent}26, transparent 70%)`,
          }}
        />

        {/* Index + pulsing energy dot */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 26,
            position: "relative",
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              fontFamily: "sans-serif",
              letterSpacing: "0.28em",
              color: accent,
            }}
          >
            {p.n}
          </span>
          <motion.span
            animate={{ scale: tilt.hovered ? [1, 1.5, 1] : 1, opacity: tilt.hovered ? [0.6, 1, 0.6] : 0.4 }}
            transition={{ duration: 1.1, repeat: tilt.hovered ? Infinity : 0 }}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: accent,
              boxShadow: `0 0 10px ${accent}`,
              display: "block",
            }}
          />
        </div>

        {/* Title */}
        <h3
          style={{
            position: "relative",
            fontSize: "clamp(20px, 2.3vw, 26px)",
            fontWeight: 900,
            fontFamily: "sans-serif",
            color: "#fff",
            letterSpacing: "-0.015em",
            lineHeight: 1.1,
            marginBottom: 14,
          }}
        >
          {p.title}
        </h3>

        {/* Description */}
        <p
          style={{
            position: "relative",
            fontSize: 12.5,
            color: "rgba(240,242,240,0.48)",
            fontFamily: "sans-serif",
            lineHeight: 1.8,
            marginBottom: 34,
            minHeight: 74,
          }}
        >
          {p.desc}
        </p>

        {/* Stat footer */}
        <div
          style={{
            position: "relative",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 18,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "clamp(30px, 3.8vw, 44px)",
                fontWeight: 900,
                fontFamily: "sans-serif",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                color: accent,
                textShadow: `0 0 24px ${accent}55`,
              }}
            >
              {p.stat}
            </div>
            <div
              style={{
                fontSize: 9,
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "rgba(240,242,240,0.34)",
                fontFamily: "sans-serif",
                marginTop: 6,
              }}
            >
              {p.statLabel}
            </div>
          </div>
          <span
            style={{
              fontSize: 16,
              color: accent,
              opacity: tilt.hovered ? 1 : 0.35,
              transform: tilt.hovered ? "translateX(4px)" : "translateX(0)",
              transition: "all 0.25s",
            }}
          >
            ↗
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PowersSection() {
  const ref = useRef(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const slide = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "var(--void)" }}>
      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.3), transparent)" }}
      />

      <div className="relative z-10 py-28">
        <div
          className="px-6 md:px-12 max-w-7xl mx-auto mb-14"
          style={{ paddingLeft: "clamp(24px, 5vw, 80px)", paddingRight: "clamp(24px, 5vw, 80px)" }}
        >
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7 }}
                style={{
                  fontSize: 10,
                  letterSpacing: "0.7em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  fontFamily: "sans-serif",
                  marginBottom: 14,
                }}
              >
                Powers &amp; Relics
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.85, delay: 0.08 }}
                style={{
                  fontSize: "clamp(40px, 6vw, 80px)",
                  fontWeight: 900,
                  fontFamily: "sans-serif",
                  color: "#fff",
                  letterSpacing: "-0.03em",
                  lineHeight: 0.92,
                }}
              >
                Forged For
                <br />
                <span className="accent-gradient">Doomsday.</span>
              </motion.h2>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button
                onClick={() => slide(-1)}
                aria-label="Scroll left"
                style={{
                  width: 44,
                  height: 44,
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "rgba(255,255,255,0.03)",
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: 16,
                }}
              >
                ←
              </button>
              <button
                onClick={() => slide(1)}
                aria-label="Scroll right"
                style={{
                  width: 44,
                  height: 44,
                  border: "1px solid rgba(34,197,94,0.45)",
                  background: "rgba(34,197,94,0.12)",
                  color: "var(--accent)",
                  cursor: "pointer",
                  fontSize: 16,
                }}
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto pb-8 pt-2 no-scrollbar"
          style={{
            paddingLeft: "clamp(24px, 5vw, 80px)",
            paddingRight: "clamp(24px, 5vw, 80px)",
            scrollSnapType: "x mandatory",
          }}
        >
          {SITE_CONFIG.powers.map((p, i) => (
            <InteractivePowerCard key={p.title} p={p} i={i} inView={inView} />
          ))}
        </div>

        <div
          className="flex items-center gap-3 mt-2"
          style={{ paddingLeft: "clamp(24px, 5vw, 80px)" }}
        >
          <div style={{ width: 32, height: 1, background: "rgba(34,197,94,0.45)" }} />
          <span
            style={{
              fontSize: 9,
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "rgba(240,242,240,0.3)",
              fontFamily: "sans-serif",
            }}
          >
            Hover to tilt · Swipe or use arrows ({SITE_CONFIG.powers.length} relics)
          </span>
        </div>
      </div>

      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.2), transparent)" }}
      />
    </section>
  );
}
