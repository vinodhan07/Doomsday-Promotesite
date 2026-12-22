"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "../config/siteConfig";
import { showToast } from "./Toast";

gsap.registerPlugin(ScrollTrigger);

const { brand, titleMain, titleSub, releaseLabel, formats, outro } = SITE_CONFIG;

export default function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const inView = useInView(overlayRef, { once: true });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const container = containerRef.current;
    const bg = bgRef.current;
    if (!container || !bg) return;

    const gCtx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { scale: 1.06, y: "-3%" },
        {
          scale: 1.18,
          y: "3%",
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.4,
          },
        }
      );
    }, container);

    return () => gCtx.revert();
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4, ry: px * 4 });
  }

  return (
    <div
      id="tickets"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{ position: "relative", minHeight: "100dvh", overflow: "hidden", perspective: 1200 }}
    >
      {/* 4K Doctor Doom Outstretched Hands — Parallax Backdrop */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none"
        style={{ willChange: "transform" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={outro.fallbackImage}
          alt="Doctor Doom — The Final Incursion"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 20%",
            filter: "contrast(1.06) brightness(0.76)",
          }}
        />
      </div>

      {/* Atmospheric emerald & obsidian scrims */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 72% 72% at 50% 48%, rgba(4,6,8,0.16) 0%, rgba(4,6,8,0.9) 100%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#040608] to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#020304] via-[#020304]/80 to-transparent pointer-events-none" />

      {/* 3D Rotating Multiverse Ring Illustration */}
      <motion.svg
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: "min(92vw, 960px)", height: "min(92vw, 960px)", opacity: 0.14 }}
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle cx="300" cy="300" r="280" stroke="#22c55e" strokeWidth="0.7" strokeDasharray="6 10" />
        <circle cx="300" cy="300" r="228" stroke="#4ade80" strokeWidth="0.5" strokeDasharray="2 12" />
        <polygon points="300,45 520,172 520,428 300,555 80,428 80,172" stroke="#22c55e" strokeWidth="0.6" />
        <polygon points="300,90 482,195 482,405 300,510 118,405 118,195" stroke="#FF7A00" strokeOpacity="0.45" strokeWidth="0.5" />
      </motion.svg>

      {/* Center Safe-Zone Banner Content with Subtle 3D Tilt */}
      <div
        ref={overlayRef}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6"
        style={{ minHeight: "100dvh", paddingBottom: 110 }}
      >
        <motion.div
          animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          style={{ transformStyle: "preserve-3d", maxWidth: 960 }}
        >
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "6px 18px",
              marginBottom: 24,
              background: "rgba(34,197,94,0.14)",
              border: "1px solid rgba(34,197,94,0.45)",
              backdropFilter: "blur(10px)",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#22c55e",
                boxShadow: "0 0 10px #22c55e",
              }}
            />
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: "#e9fcef",
              }}
            >
              Now In Cinemas · {releaseLabel}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.08 }}
            style={{
              fontSize: "clamp(46px, 11vw, 132px)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-0.03em",
              lineHeight: 0.92,
              textShadow: "0 10px 60px rgba(0,0,0,0.9), 0 0 70px rgba(34,197,94,0.28)",
            }}
          >
            {titleMain}
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.16 }}
            style={{
              fontSize: "clamp(14px, 3vw, 34px)",
              fontWeight: 700,
              color: "var(--accent)",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              marginTop: 14,
              textShadow: "0 0 40px rgba(34,197,94,0.65)",
            }}
          >
            {titleSub}
          </motion.h3>

          {/* CTA Controls */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.28 }}
            style={{
              marginTop: 38,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
            }}
          >
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                showToast("Book Your Seats!", `${brand}: ${titleMain} — Now In Cinemas`)
              }
              style={{
                padding: "16px 42px",
                background: "var(--accent)",
                color: "#040608",
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                border: "none",
                cursor: "pointer",
                minHeight: 50,
              }}
            >
              Get Tickets Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03, borderColor: "rgba(34,197,94,0.85)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                document.getElementById("trailers")?.scrollIntoView({ behavior: "smooth" })
              }
              style={{
                padding: "16px 38px",
                background: "rgba(4,6,8,0.6)",
                border: "1px solid rgba(255,255,255,0.28)",
                backdropFilter: "blur(12px)",
                color: "#fff",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                cursor: "pointer",
                minHeight: 50,
              }}
            >
              Watch Trailer
            </motion.button>
          </motion.div>

          {/* Format Badges */}
          <div
            style={{
              marginTop: 30,
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {formats.map((b) => (
              <span
                key={b}
                style={{
                  fontSize: 9.5,
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  padding: "6px 12px",
                  border: "1px solid rgba(255,255,255,0.16)",
                  background: "rgba(4,6,8,0.45)",
                  backdropFilter: "blur(6px)",
                  color: "rgba(240,242,240,0.65)",
                }}
              >
                {b}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
