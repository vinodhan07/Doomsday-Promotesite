"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "../config/siteConfig";
import { showToast } from "./Toast";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "Story", target: "story" },
  { label: "Characters", target: "characters" },
  { label: "Gallery", target: "gallery" },
  { label: "Trailer", target: "trailers" },
  { label: "Tickets", target: "tickets" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: "top -60",
        onUpdate: (self) => {
          if (!navRef.current) return;
          if (self.scroll() > 60) {
            navRef.current.style.background = "rgba(4,6,8,0.94)";
            navRef.current.style.borderBottomColor = "rgba(34,197,94,0.22)";
            navRef.current.style.backdropFilter = "blur(18px)";
          } else {
            navRef.current.style.background = "transparent";
            navRef.current.style.borderBottomColor = "transparent";
            navRef.current.style.backdropFilter = "none";
          }
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 border-b transition-all duration-500"
      style={{ borderBottomColor: "transparent" }}
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div className="w-10 h-10 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo/doom-mask-logo.png"
              alt={SITE_CONFIG.titleMain}
              style={{
                width: 38,
                height: 38,
                objectFit: "contain",
                filter: "drop-shadow(0 0 10px rgba(34,197,94,0.75))",
              }}
            />
          </div>
          <div className="hidden md:block text-left">
            <div
              className="text-[10px] tracking-[0.5em] uppercase font-light"
              style={{ color: "rgba(240,242,240,0.55)", fontFamily: "sans-serif" }}
            >
              {SITE_CONFIG.brand}
            </div>
            <div
              className="text-[9px] tracking-[0.38em] uppercase font-semibold"
              style={{ color: "var(--accent)", fontFamily: "sans-serif" }}
            >
              {SITE_CONFIG.titleMain}
            </div>
          </div>
        </button>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10">
          {LINKS.map(({ label, target }) => (
            <button
              key={label}
              onClick={() => scrollTo(target)}
              className="text-xs tracking-[0.25em] uppercase transition-colors duration-300"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(240,242,240,0.45)",
                fontFamily: "sans-serif",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "rgba(240,242,240,0.45)")
              }
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: "0 0 26px rgba(34,197,94,0.42)" }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            scrollTo("tickets");
            showToast("Incursion Alert", `Prepare for ${SITE_CONFIG.releaseLabel}`);
          }}
          className="text-xs tracking-[0.25em] uppercase px-6 py-2.5 font-bold transition-all duration-300"
          style={{
            background: "var(--accent)",
            color: "#040608",
            border: "none",
            cursor: "pointer",
            fontFamily: "sans-serif",
          }}
        >
          Get Tickets
        </motion.button>
      </div>
    </motion.nav>
  );
}
