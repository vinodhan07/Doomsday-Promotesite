"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SITE_CONFIG } from "../config/siteConfig";

function useCountdown(targetISO: string) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, released: false });
  useEffect(() => {
    const targetMs = new Date(targetISO).getTime();
    function update() {
      const now = Date.now();
      const diff = Math.abs(targetMs - now);
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
        released: now >= targetMs,
      });
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetISO]);
  return time;
}

function TimeUnit({ val, label }: { val: number; label: string }) {
  const display = String(val).padStart(2, "0");
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          position: "relative",
          width: "clamp(60px, 13vw, 180px)",
          overflow: "hidden",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "0 0 auto 0",
            height: 2,
            background: "var(--accent)",
            zIndex: 2,
          }}
        />
        <div style={{ padding: "clamp(10px, 3vw, 40px) 0 clamp(8px, 2vw, 28px)", textAlign: "center" }}>
          <span
            style={{
              fontSize: "clamp(32px, 9vw, 110px)",
              fontWeight: 900,
              fontFamily: "sans-serif",
              color: "#fff",
              letterSpacing: "-0.05em",
              lineHeight: 1,
              display: "block",
              textShadow: "0 0 60px rgba(34,197,94,0.28), 0 2px 20px rgba(0,0,0,0.8)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {display}
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: 1,
            background: "rgba(0,0,0,0.65)",
            zIndex: 3,
          }}
        />
      </div>
      <p
        style={{
          marginTop: 8,
          fontSize: 8,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(34,197,94,0.55)",
          fontFamily: "sans-serif",
        }}
      >
        {label}
      </p>
    </div>
  );
}

function Colon() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "clamp(6px, 1vw, 10px)",
        paddingBottom: "clamp(20px, 4vw, 32px)",
        alignSelf: "center",
      }}
    >
      <div
        style={{
          width: "clamp(3px, 0.5vw, 5px)",
          height: "clamp(3px, 0.5vw, 5px)",
          borderRadius: "50%",
          background: "rgba(34,197,94,0.5)",
        }}
      />
      <div
        style={{
          width: "clamp(3px, 0.5vw, 5px)",
          height: "clamp(3px, 0.5vw, 5px)",
          borderRadius: "50%",
          background: "rgba(34,197,94,0.5)",
        }}
      />
    </div>
  );
}

export default function QuoteSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const time = useCountdown(SITE_CONFIG.releaseDateISO);

  const units = [
    { label: "Days", val: time.days },
    { label: "Hours", val: time.hours },
    { label: "Minutes", val: time.minutes },
    { label: "Seconds", val: time.seconds },
  ];

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "var(--void)" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(34,197,94,0.09) 0%, transparent 65%)",
        }}
      />
      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.25), transparent)" }}
      />

      <div
        className="relative z-10 max-w-6xl mx-auto"
        style={{ padding: "clamp(48px, 8vw, 128px) clamp(16px, 4vw, 24px)", textAlign: "center" }}
      >
        <p
          style={{
            fontSize: 10,
            letterSpacing: "0.6em",
            textTransform: "uppercase",
            color: "rgba(34,197,94,0.6)",
            fontFamily: "sans-serif",
            marginBottom: "clamp(20px, 4vw, 52px)",
          }}
        >
          {time.released ? "Now In Cinemas · Since Dec 17, 2026" : "Releasing In"}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            gap: "clamp(4px, 1.5vw, 16px)",
            marginBottom: "clamp(36px, 6vw, 80px)",
          }}
        >
          {units.map((u, i) => (
            <div
              key={u.label}
              style={{ display: "flex", alignItems: "flex-start", gap: "clamp(4px, 1.5vw, 16px)" }}
            >
              <TimeUnit val={u.val} label={u.label} />
              {i < units.length - 1 && <Colon />}
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ maxWidth: 860, margin: "0 auto", textAlign: "left", position: "relative" }}
        >
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: -10,
              left: 0,
              fontSize: "clamp(60px, 18vw, 220px)",
              fontFamily: "Georgia, serif",
              color: "rgba(34,197,94,0.1)",
              lineHeight: 1,
              fontWeight: 900,
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            &ldquo;
          </div>
          <p
            style={{
              fontSize: "clamp(20px, 4.5vw, 60px)",
              fontWeight: 700,
              fontFamily: "sans-serif",
              color: "#fff",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              marginBottom: 6,
            }}
          >
            {SITE_CONFIG.quote.line1}
          </p>
          <p
            style={{
              fontSize: "clamp(26px, 6vw, 80px)",
              fontWeight: 900,
              fontFamily: "sans-serif",
              color: "var(--accent)",
              letterSpacing: "-0.03em",
              lineHeight: 1,
              marginBottom: 6,
              textShadow: "0 0 60px rgba(34,197,94,0.45)",
            }}
          >
            {SITE_CONFIG.quote.line2}
          </p>
          <p
            style={{
              fontSize: "clamp(18px, 3.8vw, 52px)",
              fontWeight: 300,
              fontFamily: "sans-serif",
              color: "rgba(240,242,240,0.75)",
              letterSpacing: "-0.01em",
              lineHeight: 1.15,
            }}
          >
            {SITE_CONFIG.quote.line3}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: "clamp(20px, 4vw, 40px)",
            }}
          >
            <div style={{ width: 32, height: 1, background: "rgba(34,197,94,0.5)" }} />
            <p
              style={{
                fontSize: 9,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(34,197,94,0.5)",
                fontFamily: "sans-serif",
              }}
            >
              {SITE_CONFIG.quote.attribution}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
