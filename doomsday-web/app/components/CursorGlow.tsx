"use client";
import { useEffect, useRef, useState } from "react";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    // Only enable on fine-pointer desktop devices
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    const dot = { x: target.x, y: target.y };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el) return;
      const interactive = el.closest("a, button, [role='button'], .group, img");
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      // Smooth spring-like lerp for outer glow and snappier lerp for dot
      current.x += (target.x - current.x) * 0.1;
      current.y += (target.y - current.y) * 0.1;
      dot.x += (target.x - dot.x) * 0.32;
      dot.y += (target.y - dot.y) * 0.32;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${hovering ? 1.35 : 1})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%) scale(${hovering ? 1.8 : 1})`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [hovering]);

  return (
    <>
      {/* Large soft emerald/orange ambient follower glow */}
      <div
        ref={glowRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 340,
          height: 340,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9990,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.35s ease",
          background:
            "radial-gradient(circle, rgba(34,197,94,0.16) 0%, rgba(255,122,0,0.06) 40%, transparent 72%)",
          filter: "blur(24px)",
          willChange: "transform, opacity",
        }}
      />
      {/* Crisp glowing center dot */}
      <div
        ref={dotRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          opacity: visible ? 0.9 : 0,
          transition: "opacity 0.25s ease, background 0.25s ease",
          background: hovering ? "#FF7A00" : "#4ade80",
          boxShadow: hovering
            ? "0 0 14px rgba(255,122,0,0.9), 0 0 28px rgba(255,122,0,0.45)"
            : "0 0 12px rgba(74,222,128,0.9), 0 0 24px rgba(34,197,94,0.45)",
          willChange: "transform, opacity",
        }}
      />
    </>
  );
}
