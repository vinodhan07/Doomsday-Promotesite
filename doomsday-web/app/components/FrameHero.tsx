"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "../config/siteConfig";

gsap.registerPlugin(ScrollTrigger);

const { hero, releaseDateISO, releaseLabel, brand, titleMain, titleSub, studio } = SITE_CONFIG;
const PAD = (n: number) => String(n).padStart(3, "0");
const FRAME_URL = (i: number) => `${hero.folder}/${hero.filePrefix}${PAD(i)}.${hero.ext}`;

function useHeroCountdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0, released: false });
  useEffect(() => {
    const releaseMs = new Date(releaseDateISO).getTime();
    const tick = () => {
      const now = Date.now();
      const diff = Math.abs(releaseMs - now);
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
        released: now >= releaseMs,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export default function FrameHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<HTMLDivElement>(null);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const stateRef = useRef({ progress: 0 });
  const { d, h, m, s, released } = useHeroCountdown();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const hasSequence = hero.frameCount > 0;
    const particles = Array.from({ length: 70 }, (_, i) => ({
      angle: (i / 70) * Math.PI * 2,
      radius: 0.14 + ((i * 37) % 100) / 150,
      speed: 0.18 + ((i * 19) % 100) / 280,
      size: 1 + (i % 3),
      hue: i % 5 === 0 ? "#4ade80" : i % 7 === 0 ? "#38bdf8" : i % 11 === 0 ? "#ef4444" : "#22c55e",
    }));

    function drawProcedural(p: number, time: number) {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const minDim = Math.min(w, h);

      ctx.fillStyle = "#040608";
      ctx.fillRect(0, 0, w, h);

      // Deep radial multiverse vortex glow
      const glowRadius = minDim * (0.42 + p * 0.55);
      const rg = ctx.createRadialGradient(cx, cy, minDim * 0.04, cx, cy, glowRadius);
      rg.addColorStop(0, `rgba(74,222,128,${0.26 + p * 0.18})`);
      rg.addColorStop(0.32, "rgba(22,163,74,0.16)");
      rg.addColorStop(0.68, "rgba(15,23,42,0.08)");
      rg.addColorStop(1, "rgba(4,6,8,0)");
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);

      // Rotating hexagonal incursion rings zooming with scroll progress
      ctx.save();
      ctx.translate(cx, cy);
      for (let r = 0; r < 6; r++) {
        const depth = ((r / 6 + p * 1.45) % 1);
        const rad = minDim * (0.1 + depth * 0.72);
        const alpha = Math.sin(depth * Math.PI) * 0.45;
        ctx.save();
        ctx.rotate(time * 0.00018 * (r % 2 === 0 ? 1 : -1) + p * (r % 2 === 0 ? 1.1 : -0.9));
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2;
          const x = Math.cos(a) * rad;
          const y = Math.sin(a) * rad;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle =
          r === 2
            ? `rgba(56,189,248,${alpha * 0.55})`
            : r === 4
              ? `rgba(239,68,68,${alpha * 0.45})`
              : `rgba(34,197,94,${alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      // Orbiting energy embers
      for (const pt of particles) {
        const a = pt.angle + time * 0.0003 * pt.speed + p * 2.4;
        const rad = minDim * (pt.radius + p * 0.16);
        const x = Math.cos(a) * rad * 1.3;
        const y = Math.sin(a) * rad * 0.78;
        ctx.fillStyle = pt.hue;
        ctx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(a * 2 + time * 0.001));
        ctx.beginPath();
        ctx.arc(x, y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    function drawFrame(p: number) {
      if (!canvas || !ctx) return;
      const idx = Math.min(hero.frameCount - 1, Math.max(0, Math.round(p * (hero.frameCount - 1))));
      const img = framesRef.current[idx];
      if (!img?.complete || img.naturalWidth === 0) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const s = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    }

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (hasSequence) drawFrame(stateRef.current.progress);
      else drawProcedural(stateRef.current.progress, performance.now());
    }

    if (hasSequence) {
      for (let i = 0; i < hero.frameCount; i++) {
        const img = new Image();
        img.src = FRAME_URL(hero.firstFrame + i);
        img.onload = () => {
          if (i === 0) {
            resize();
            drawFrame(0);
          }
        };
        framesRef.current.push(img);
      }
    }

    window.addEventListener("resize", resize);
    resize();

    let rafId = 0;
    const renderLoop = (now: number) => {
      if (!hasSequence) {
        drawProcedural(stateRef.current.progress, now);
        rafId = requestAnimationFrame(renderLoop);
      }
    };
    if (!hasSequence) rafId = requestAnimationFrame(renderLoop);

    const gCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });

      tl.to(
        stateRef.current,
        {
          progress: 1,
          ease: "none",
          duration: 1,
          onUpdate: () => {
            if (hasSequence) drawFrame(stateRef.current.progress);
          },
        },
        0
      );

      if (titleRef.current) {
        tl.to(titleRef.current, { opacity: 0, y: -42, duration: 0.09 }, 0.06);
      }

      captionRefs.current.forEach((el, i) => {
        if (!el) return;
        const start = hero.captions[i].at;
        tl.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.07 }, start);
        tl.to(el, { opacity: 0, y: -20, duration: 0.06 }, start + 0.16);
      });

      if (timerRef.current) {
        tl.fromTo(timerRef.current, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.08 }, 0.5);
      }
    }, container);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      gCtx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} style={{ height: "600vh", position: "relative" }}>
      <div className="sticky top-0 w-full overflow-hidden" style={{ height: "100vh" }}>
        {/* Canvas (frame sequence OR procedural energy rift fallback) */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Subtle emblem silhouette behind title when no video frames exist */}
        {hero.frameCount === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo/doomsday-emblem.svg"
              alt=""
              style={{
                width: "clamp(260px, 42vw, 520px)",
                height: "auto",
                opacity: 0.12,
                animation: "riftPulse 6s ease-in-out infinite",
                filter: "drop-shadow(0 0 80px rgba(34,197,94,0.45))",
              }}
            />
          </div>
        )}

        {/* Cinematic vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 28%, rgba(4,6,8,0.85) 100%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#040608] to-transparent pointer-events-none" />

        {/* Letterbox top */}
        <div className="absolute inset-x-0 top-0 h-14 pointer-events-none" style={{ background: "rgba(0,0,0,0.55)" }} />

        {/* Letterbox bottom ticker */}
        <div
          className="absolute inset-x-0 bottom-0 h-14 pointer-events-none overflow-hidden"
          style={{ background: "#000", borderTop: "1px solid rgba(34,197,94,0.28)" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              height: "100%",
              width: "max-content",
              whiteSpace: "nowrap",
              animation: "tickerScroll 20s linear infinite",
            }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "clamp(20px, 4vw, 56px)",
                  paddingRight: "clamp(20px, 4vw, 56px)",
                  fontSize: "clamp(10px, 1vw, 13px)",
                  fontFamily: "sans-serif",
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  color: "rgba(240,242,240,0.85)",
                  fontWeight: 700,
                }}
              >
                <span style={{ color: "rgba(34,197,94,0.8)", fontSize: "8px" }}>◆</span>
                <span>
                  {brand}: {titleMain}
                </span>
                <span style={{ color: "rgba(34,197,94,0.55)" }}>—</span>
                <span style={{ color: "var(--accent)" }}>{releaseLabel}</span>
                <span style={{ color: "rgba(34,197,94,0.55)" }}>—</span>
                <span style={{ color: "rgba(240,242,240,0.45)", fontWeight: 400 }}>
                  Doom · Thor · Cap · Wanda
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Countdown (reveals at 50% scroll) */}
        <div
          ref={timerRef}
          className="absolute pointer-events-none"
          style={{ top: "clamp(72px, 10vh, 110px)", right: "clamp(24px, 5vw, 72px)", opacity: 0 }}
        >
          <p
            style={{
              fontSize: 8,
              letterSpacing: "0.6em",
              textTransform: "uppercase",
              color: "rgba(34,197,94,0.7)",
              fontFamily: "sans-serif",
              textAlign: "right",
              marginBottom: 10,
            }}
          >
            {released ? "In Cinemas Since Dec 17" : "Releasing In"}
          </p>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
            {[
              { v: d, l: "D" },
              { v: h, l: "H" },
              { v: m, l: "M" },
              { v: s, l: "S" },
            ].map(({ v, l }, i, arr) => (
              <div key={l} style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "clamp(22px, 3.5vw, 38px)",
                      fontWeight: 900,
                      fontFamily: "sans-serif",
                      color: "#fff",
                      letterSpacing: "-0.04em",
                      lineHeight: 1,
                      textShadow: "0 0 30px rgba(34,197,94,0.35)",
                      fontVariantNumeric: "tabular-nums",
                      padding: "8px 10px 6px",
                      background: "rgba(4,6,8,0.6)",
                      backdropFilter: "blur(10px)",
                      borderTop: "1px solid rgba(34,197,94,0.5)",
                      minWidth: "clamp(42px, 5vw, 58px)",
                    }}
                  >
                    {String(v).padStart(2, "0")}
                  </div>
                  <div
                    style={{
                      fontSize: 7,
                      letterSpacing: "0.35em",
                      textTransform: "uppercase",
                      color: "rgba(34,197,94,0.5)",
                      fontFamily: "sans-serif",
                      marginTop: 5,
                    }}
                  >
                    {l}
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <span
                    style={{
                      fontSize: "clamp(14px, 2.5vw, 22px)",
                      color: "rgba(34,197,94,0.4)",
                      fontWeight: 300,
                      paddingTop: 6,
                      fontFamily: "sans-serif",
                    }}
                  >
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Scan line */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
          <div
            className="w-full h-32 bg-gradient-to-b from-transparent via-emerald-500 to-transparent"
            style={{ animation: "scanline 5s linear infinite" }}
          />
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-40" />

        {/* Initial Title */}
        <div
          ref={titleRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        >
          <p
            className="text-[10px] tracking-[0.8em] uppercase mb-6"
            style={{ color: "var(--accent)", fontFamily: "sans-serif" }}
          >
            {studio}
          </p>
          <h1 className="font-black uppercase leading-none" style={{ fontFamily: "sans-serif" }}>
            <span
              className="block text-6xl md:text-8xl lg:text-9xl"
              style={{
                color: "#fff",
                letterSpacing: "-0.02em",
                textShadow: "0 0 80px rgba(34,197,94,0.45), 0 4px 40px rgba(0,0,0,0.8)",
              }}
            >
              {titleMain}
            </span>
            <span
              className="block text-2xl md:text-4xl lg:text-5xl mt-4 italic"
              style={{
                color: "var(--accent)",
                letterSpacing: "0.12em",
                textShadow: "0 0 60px rgba(34,197,94,0.7)",
              }}
            >
              {titleSub}
            </span>
          </h1>
          <div className="mt-8 flex items-center gap-4">
            <div className="h-px w-16" style={{ background: "rgba(34,197,94,0.5)" }} />
            <span
              className="text-xs tracking-[0.4em] uppercase"
              style={{ color: "rgba(240,242,240,0.55)", fontFamily: "sans-serif" }}
            >
              In Cinemas {releaseLabel}
            </span>
            <div className="h-px w-16" style={{ background: "rgba(34,197,94,0.5)" }} />
          </div>
        </div>

        {/* Scroll captions */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: "clamp(24px, 5vw, 72px)",
            bottom: "clamp(80px, 12vh, 130px)",
            width: "clamp(280px, 38vw, 520px)",
          }}
        >
          {hero.captions.map((c, i) => (
            <div
              key={c.text}
              ref={(el) => {
                captionRefs.current[i] = el;
              }}
              className="absolute bottom-0"
              style={{ opacity: 0, left: 0 }}
            >
              <div style={{ width: 28, height: 2, background: "var(--accent)", marginBottom: 10 }} />
              <p
                style={{
                  fontSize: "clamp(15px, 1.8vw, 22px)",
                  fontWeight: 400,
                  fontStyle: "italic",
                  fontFamily: "Georgia, serif",
                  color: "rgba(240,242,240,0.92)",
                  lineHeight: 1.4,
                  textShadow: "0 2px 20px rgba(0,0,0,1)",
                }}
              >
                {c.text}
              </p>
              <p
                style={{
                  marginTop: 8,
                  fontSize: "clamp(8px, 0.9vw, 11px)",
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  color: "rgba(34,197,94,0.85)",
                  fontFamily: "sans-serif",
                  textShadow: "0 0 16px rgba(34,197,94,0.5)",
                }}
              >
                {c.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span
            className="text-[9px] tracking-[0.5em] uppercase"
            style={{ color: "var(--accent)", fontFamily: "sans-serif" }}
          >
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-[#22c55e] to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  );
}
