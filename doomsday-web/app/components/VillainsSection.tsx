"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SITE_CONFIG } from "../config/siteConfig";

export default function VillainsSection() {
  const ref = useRef(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const slide = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "var(--void)" }}>
      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.28), transparent)" }}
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
                Threat Matrix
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
                Reality
                <br />
                Under
                <br />
                <span className="accent-gradient">Siege.</span>
              </motion.h2>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button
                onClick={() => slide(-1)}
                aria-label="Scroll threats left"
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
                aria-label="Scroll threats right"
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
          {SITE_CONFIG.threats.map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.45, delay: 0.06 * i }}
              className="group flex-shrink-0"
              style={{
                scrollSnapAlign: "start",
                width: "clamp(280px, 29vw, 375px)",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.025)",
                padding: "36px 32px",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 14px 36px rgba(0,0,0,0.35)",
              }}
            >
              <div
                className="absolute inset-x-0 top-0 h-0.5 transition-all duration-300 group-hover:h-1"
                style={{ background: v.color, boxShadow: `0 0 18px ${v.color}` }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse 85% 65% at 50% 0%, ${v.color}22 0%, transparent 72%)`,
                }}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 28,
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    fontFamily: "sans-serif",
                    letterSpacing: "0.28em",
                    color: v.color,
                  }}
                >
                  {v.n}
                </span>
                <span
                  style={{
                    fontSize: 8.5,
                    fontWeight: 700,
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    padding: "4px 10px",
                    border: `1px solid ${v.color}55`,
                    background: `${v.color}14`,
                    color: v.color,
                    fontFamily: "sans-serif",
                  }}
                >
                  {v.threat}
                </span>
              </div>
              <h3
                style={{
                  fontSize: "clamp(24px, 3vw, 34px)",
                  fontWeight: 900,
                  fontFamily: "sans-serif",
                  color: "#fff",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.05,
                  marginBottom: 16,
                }}
              >
                {v.name}
              </h3>
              <p
                style={{
                  fontSize: 12.5,
                  color: "rgba(240,242,240,0.46)",
                  fontFamily: "sans-serif",
                  lineHeight: 1.85,
                  marginBottom: 36,
                  minHeight: 76,
                }}
              >
                {v.desc}
              </p>
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "sans-serif",
                    }}
                  >
                    Threat Index
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      fontFamily: "sans-serif",
                      color: "#fff",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {v.level}
                    <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>/100</span>
                  </span>
                </div>
                <div style={{ width: "100%", height: 3, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${v.level}%` } : {}}
                    transition={{ duration: 1.1, delay: 0.15 + 0.06 * i, ease: "easeOut" }}
                    style={{ height: "100%", background: v.color, boxShadow: `0 0 12px ${v.color}99` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.2), transparent)" }}
      />
    </section>
  );
}
