"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { SITE_CONFIG } from "../config/siteConfig";

export default function OriginSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const { story } = SITE_CONFIG;

  return (
    <section
      id="story"
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "var(--void)", minHeight: "100vh" }}
    >
      {/* Parallax emerald orb */}
      <motion.div style={{ y: bgY }} className="absolute pointer-events-none" aria-hidden>
        <div
          style={{
            position: "absolute",
            top: "10vh",
            left: "-20vw",
            width: "70vw",
            height: "70vw",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(34,197,94,0.14) 0%, rgba(34,197,94,0.04) 40%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </motion.div>

      {/* Diagonal slash accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          style={{
            position: "absolute",
            top: 0,
            right: "38%",
            width: 1,
            height: "100%",
            background:
              "linear-gradient(180deg, transparent 0%, rgba(34,197,94,0.16) 30%, rgba(34,197,94,0.16) 70%, transparent 100%)",
          }}
        />
        <svg
          className="absolute inset-0 w-full h-full"
          style={{ opacity: 0.045 }}
          preserveAspectRatio="xMidYMid slice"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1={`${-20 + i * 18}%`}
              y1="0"
              x2={`${20 + i * 18}%`}
              y2="100%"
              stroke="#22c55e"
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.32), transparent)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-20 items-start">
          {/* LEFT */}
          <div className="relative">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              style={{
                fontSize: 10,
                letterSpacing: "0.7em",
                textTransform: "uppercase",
                color: "rgba(34,197,94,0.7)",
                fontFamily: "sans-serif",
                marginBottom: 28,
              }}
            >
              {story.label}
            </motion.p>

            {/* Staggered giant title */}
            <div style={{ overflow: "hidden", marginBottom: 48 }}>
              {story.headlineWords.map((word, i) => {
                const isHighlight = word === story.highlightWord;
                return (
                  <motion.div
                    key={word}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={inView ? { y: "0%", opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <span
                      style={{
                        display: "block",
                        fontSize: "clamp(60px, 10vw, 128px)",
                        fontWeight: 900,
                        fontFamily: "sans-serif",
                        letterSpacing: "-0.03em",
                        lineHeight: 0.88,
                        color: isHighlight ? "var(--accent)" : "#fff",
                        textShadow: isHighlight
                          ? "0 0 80px rgba(34,197,94,0.5)"
                          : "0 4px 40px rgba(0,0,0,0.6)",
                      }}
                    >
                      {word}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {story.paragraphs.map((p, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.4 + idx * 0.1 }}
                style={{
                  fontSize: 14,
                  lineHeight: 1.95,
                  color: idx === 0 ? "rgba(240,242,240,0.58)" : "rgba(240,242,240,0.34)",
                  maxWidth: 440,
                  marginBottom: idx === 0 ? 20 : 56,
                }}
              >
                {p}
              </motion.p>
            ))}

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              style={{ display: "flex", gap: 0, borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              {story.stats.map((s, i) => (
                <div
                  key={s.label}
                  style={{
                    flex: 1,
                    padding: "24px 0",
                    borderRight: i < story.stats.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                    paddingLeft: i > 0 ? 28 : 0,
                  }}
                >
                  <div
                    className="accent-gradient"
                    style={{
                      fontSize: "clamp(26px, 3.8vw, 42px)",
                      fontWeight: 900,
                      fontFamily: "sans-serif",
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                    }}
                  >
                    {s.val}
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.4em",
                      textTransform: "uppercase",
                      color: "rgba(240,242,240,0.28)",
                      fontFamily: "sans-serif",
                      marginTop: 8,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Act Timeline with subtle geometric illustration */}
          <div className="relative mt-16 lg:mt-24">
            <svg
              aria-hidden
              viewBox="0 0 320 320"
              fill="none"
              style={{
                position: "absolute",
                right: -40,
                top: -30,
                width: 300,
                height: 300,
                opacity: 0.08,
                pointerEvents: "none",
              }}
            >
              <circle cx="160" cy="160" r="140" stroke="#22c55e" strokeWidth="1" strokeDasharray="6 8" />
              <polygon points="160,26 276,93 276,227 160,294 44,227 44,93" stroke="#4ade80" strokeWidth="0.9" />
              <polygon points="160,72 236,116 236,204 160,248 84,204 84,116" stroke="#FF7A00" strokeWidth="0.8" />
              <circle cx="160" cy="160" r="18" stroke="#22c55e" strokeWidth="1.2" />
            </svg>
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: 1,
                background:
                  "linear-gradient(180deg, transparent, rgba(34,197,94,0.65) 20%, rgba(34,197,94,0.65) 80%, transparent)",
                transformOrigin: "top",
              }}
            />

            <div className="pl-10 flex flex-col gap-0">
              {story.acts.map((act, i) => (
                <motion.div
                  key={act.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.3 + 0.15 * i }}
                  className="group relative"
                  style={{ paddingBottom: i < story.acts.length - 1 ? 48 : 0 }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: -47,
                      top: 6,
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      border: "1px solid var(--accent)",
                      background: "var(--void)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    className="group-hover:shadow-[0_0_12px_rgba(34,197,94,0.8)] transition-shadow duration-300"
                  >
                    <div
                      style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent)" }}
                    />
                  </div>

                  <p
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.5em",
                      textTransform: "uppercase",
                      color: "rgba(34,197,94,0.6)",
                      fontFamily: "sans-serif",
                      marginBottom: 10,
                    }}
                  >
                    {act.label}
                  </p>
                  <h4
                    style={{
                      fontSize: "clamp(20px, 2.5vw, 30px)",
                      fontWeight: 700,
                      fontFamily: "sans-serif",
                      color: "#fff",
                      letterSpacing: "-0.01em",
                      marginBottom: 12,
                      lineHeight: 1.1,
                    }}
                    className="group-hover:text-emerald-400 transition-colors duration-300"
                  >
                    {act.title}
                  </h4>
                  <p
                    style={{
                      fontSize: 13,
                      lineHeight: 1.85,
                      color: "rgba(240,242,240,0.42)",
                      maxWidth: 400,
                    }}
                  >
                    {act.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.22), transparent)" }}
      />
    </section>
  );
}
