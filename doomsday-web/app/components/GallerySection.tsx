"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { SITE_CONFIG, type GalleryItem } from "../config/siteConfig";

const IMAGES = SITE_CONFIG.gallery;

export default function GallerySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const h = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  const markFailed = (src: string) => setFailed((prev) => ({ ...prev, [src]: true }));

  return (
    <section id="gallery" ref={ref} className="relative overflow-hidden" style={{ background: "var(--void)" }}>
      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.3), transparent)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-28">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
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
              Gallery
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
              Key
              <br />
              <span className="accent-gradient">Visuals.</span>
            </motion.h2>
          </div>
          <p
            style={{
              fontSize: 12,
              color: "rgba(240,242,240,0.38)",
              fontFamily: "sans-serif",
              lineHeight: 1.8,
              maxWidth: 280,
            }}
          >
            Cinematic stills from the multiverse convergence. Click any visual to expand.
          </p>
        </div>

        {isMobile ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <GalleryCell img={IMAGES[0]} delay={0} inView={inView} failed={!!failed[IMAGES[0].src]} onFail={() => markFailed(IMAGES[0].src)} style={{ height: "48vw" }} onClick={() => !failed[IMAGES[0].src] && setLightbox(IMAGES[0].src)} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <GalleryCell img={IMAGES[2]} delay={0.08} inView={inView} failed={!!failed[IMAGES[2].src]} onFail={() => markFailed(IMAGES[2].src)} style={{ height: "40vw" }} onClick={() => !failed[IMAGES[2].src] && setLightbox(IMAGES[2].src)} />
              <GalleryCell img={IMAGES[3]} delay={0.12} inView={inView} failed={!!failed[IMAGES[3].src]} onFail={() => markFailed(IMAGES[3].src)} style={{ height: "40vw" }} onClick={() => !failed[IMAGES[3].src] && setLightbox(IMAGES[3].src)} />
            </div>
            <GalleryCell img={IMAGES[1]} delay={0.16} inView={inView} failed={!!failed[IMAGES[1].src]} onFail={() => markFailed(IMAGES[1].src)} style={{ height: "60vw" }} onClick={() => !failed[IMAGES[1].src] && setLightbox(IMAGES[1].src)} />
            <GalleryCell img={IMAGES[4]} delay={0.2} inView={inView} failed={!!failed[IMAGES[4].src]} onFail={() => markFailed(IMAGES[4].src)} style={{ height: "36vw" }} onClick={() => !failed[IMAGES[4].src] && setLightbox(IMAGES[4].src)} />
          </div>
        ) : (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(12, 1fr)",
                gridTemplateRows: "42vh 32vh",
                gap: 8,
              }}
            >
              <GalleryCell img={IMAGES[0]} delay={0} inView={inView} failed={!!failed[IMAGES[0].src]} onFail={() => markFailed(IMAGES[0].src)} style={{ gridColumn: "1 / 8", gridRow: "1 / 2" }} objectPosition="center 22%" onClick={() => !failed[IMAGES[0].src] && setLightbox(IMAGES[0].src)} />
              <GalleryCell img={IMAGES[1]} delay={0.08} inView={inView} failed={!!failed[IMAGES[1].src]} onFail={() => markFailed(IMAGES[1].src)} style={{ gridColumn: "8 / 13", gridRow: "1 / 3" }} onClick={() => !failed[IMAGES[1].src] && setLightbox(IMAGES[1].src)} />
              <GalleryCell img={IMAGES[2]} delay={0.16} inView={inView} failed={!!failed[IMAGES[2].src]} onFail={() => markFailed(IMAGES[2].src)} style={{ gridColumn: "1 / 5", gridRow: "2 / 3" }} onClick={() => !failed[IMAGES[2].src] && setLightbox(IMAGES[2].src)} />
              <GalleryCell img={IMAGES[3]} delay={0.22} inView={inView} failed={!!failed[IMAGES[3].src]} onFail={() => markFailed(IMAGES[3].src)} style={{ gridColumn: "5 / 8", gridRow: "2 / 3" }} objectPosition="center 15%" onClick={() => !failed[IMAGES[3].src] && setLightbox(IMAGES[3].src)} />
            </div>
            <div style={{ marginTop: 8 }}>
              <GalleryCell img={IMAGES[4]} delay={0.28} inView={inView} failed={!!failed[IMAGES[4].src]} onFail={() => markFailed(IMAGES[4].src)} style={{ height: "38vh" }} objectPosition="center 20%" onClick={() => !failed[IMAGES[4].src] && setLightbox(IMAGES[4].src)} />
            </div>
          </>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center cursor-pointer"
            style={{ background: "rgba(4,6,8,0.95)", backdropFilter: "blur(16px)" }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={lightbox}
              alt="Gallery preview"
              style={{
                maxWidth: "90vw",
                maxHeight: "88vh",
                objectFit: "contain",
                boxShadow: "0 0 120px rgba(0,0,0,0.8)",
              }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setLightbox(null)}
              style={{
                position: "absolute",
                top: 24,
                right: 32,
                background: "none",
                border: "1px solid rgba(255,255,255,0.22)",
                color: "#fff",
                width: 40,
                height: 40,
                cursor: "pointer",
                fontSize: 18,
              }}
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.2), transparent)" }}
      />
    </section>
  );
}

function GalleryCell({
  img,
  delay,
  inView,
  failed,
  onFail,
  style,
  onClick,
  objectPosition = "center center",
}: {
  img: GalleryItem;
  delay: number;
  inView: boolean;
  failed: boolean;
  onFail: () => void;
  style: React.CSSProperties;
  onClick: () => void;
  objectPosition?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
      className="group relative overflow-hidden cursor-pointer"
      style={{
        ...style,
        position: "relative",
        background: `radial-gradient(ellipse 80% 70% at 50% 40%, ${img.accent}24 0%, #060908 100%)`,
      }}
      onClick={onClick}
    >
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={img.src}
          alt={img.alt}
          onError={onFail}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition,
            display: "block",
            willChange: "transform, filter",
            transition: "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), filter 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="group-hover:scale-105 group-hover:brightness-110"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div
            style={{
              width: 36,
              height: 2,
              background: img.accent,
              marginBottom: 12,
              opacity: 0.7,
            }}
          />
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#fff",
              fontFamily: "sans-serif",
            }}
          >
            {img.alt}
          </p>
          <p
            style={{
              fontSize: 10,
              letterSpacing: "0.2em",
              color: "rgba(240,242,240,0.4)",
              fontFamily: "sans-serif",
              marginTop: 6,
            }}
          >
            {img.caption}
          </p>
        </div>
      )}

      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: `inset 0 0 60px ${img.accent}44, 0 0 36px ${img.accent}28`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ border: "1px solid rgba(255,255,255,0.06)" }}
      />
      <div
        className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left pointer-events-none"
        style={{ background: img.accent }}
      />
    </motion.div>
  );
}
