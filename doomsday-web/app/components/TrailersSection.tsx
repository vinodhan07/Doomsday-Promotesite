"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const TRAILER_ID = "irVNGjRFZGk";

export default function TrailersSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [started, setStarted] = useState(false);

  return (
    <section
      id="trailers"
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "var(--void)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 55%, rgba(34,197,94,0.12) 0%, transparent 70%)",
        }}
      />
      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.35), transparent)" }}
      />

      <div
        className="relative z-10 mx-auto"
        style={{
          width: "100%",
          maxWidth: 1680,
          padding: "clamp(52px, 7vw, 108px) clamp(16px, 2.5vw, 36px)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 20,
            marginBottom: "clamp(28px, 5vw, 52px)",
          }}
        >
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              style={{
                fontSize: 10,
                letterSpacing: "0.55em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontFamily: "sans-serif",
                marginBottom: 12,
              }}
            >
              Official Trailer · Watch &amp; Replay
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.08 }}
              style={{
                fontSize: "clamp(34px, 6vw, 76px)",
                fontWeight: 900,
                fontFamily: "sans-serif",
                color: "#fff",
                letterSpacing: "-0.03em",
                lineHeight: 0.92,
              }}
            >
              Watch the
              <br />
              <span className="accent-gradient">Trailer.</span>
            </motion.h2>
          </div>

          <a
            href={`https://youtu.be/${TRAILER_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 10,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "rgba(240,242,240,0.78)",
              fontFamily: "sans-serif",
              padding: "10px 18px",
              border: "1px solid rgba(34,197,94,0.38)",
              background: "rgba(34,197,94,0.08)",
              textDecoration: "none",
            }}
          >
            Open on YouTube ↗
          </a>
        </div>

        {/* Full-Width Cinema Trailer Frame */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "relative",
            borderRadius: 4,
            overflow: "hidden",
            border: "1px solid rgba(34,197,94,0.34)",
            boxShadow:
              "0 30px 90px rgba(0,0,0,0.85), 0 0 60px rgba(34,197,94,0.14)",
            background: "#020403",
          }}
        >
          {/* Glowing corner brackets */}
          {[
            { top: 12, left: 12, borderTop: "2px solid #22c55e", borderLeft: "2px solid #22c55e" },
            { top: 12, right: 12, borderTop: "2px solid #22c55e", borderRight: "2px solid #22c55e" },
            { bottom: 12, left: 12, borderBottom: "2px solid #22c55e", borderLeft: "2px solid #22c55e" },
            { bottom: 12, right: 12, borderBottom: "2px solid #22c55e", borderRight: "2px solid #22c55e" },
          ].map((pos, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                width: 22,
                height: 22,
                zIndex: 4,
                pointerEvents: "none",
                ...pos,
              }}
            />
          ))}

          <div style={{ position: "relative", paddingBottom: "56.25%", width: "100%" }}>
            {!started ? (
              <button
                onClick={() => setStarted(true)}
                aria-label="Play Official Trailer"
                className="group"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  background: "#040608",
                  overflow: "hidden",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/gallery/01-hero.jpg"
                  alt="Avengers: Doomsday Trailer Poster"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 22%",
                    opacity: 0.72,
                    transition: "transform 0.7s ease, opacity 0.4s ease",
                  }}
                  className="group-hover:scale-105 group-hover:opacity-90"
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(4,6,8,0.18) 0%, rgba(4,6,8,0.78) 100%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      width: "clamp(72px, 9vw, 96px)",
                      height: "clamp(72px, 9vw, 96px)",
                      borderRadius: "50%",
                      background: "rgba(34,197,94,0.92)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 0 50px rgba(34,197,94,0.7)",
                      paddingLeft: 5,
                      color: "#040608",
                      fontSize: "clamp(24px, 3vw, 34px)",
                    }}
                  >
                    ▶
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.42em",
                      textTransform: "uppercase",
                      color: "#fff",
                      fontFamily: "sans-serif",
                      textShadow: "0 2px 18px rgba(0,0,0,0.9)",
                    }}
                  >
                    Play Official Trailer
                  </span>
                </div>
              </button>
            ) : (
              <iframe
                src={`https://www.youtube.com/embed/${TRAILER_ID}?autoplay=1&rel=0&modestbranding=1`}
                title="Avengers: Doomsday — Official Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  border: 0,
                }}
              />
            )}
          </div>
        </motion.div>
      </div>

      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.22), transparent)" }}
      />
    </section>
  );
}
