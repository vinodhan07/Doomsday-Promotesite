export default function Footer() {
  const strokeWhite: React.CSSProperties = {
    color: "transparent",
    WebkitTextStroke: "1.5px rgba(255,255,255,0.88)",
    paintOrder: "stroke fill",
  };

  const strokeOrange: React.CSSProperties = {
    color: "transparent",
    WebkitTextStroke: "1.5px #FF7A00",
    paintOrder: "stroke fill",
  };

  const maskOutline = (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden
      style={{
        width: "clamp(42px, 4.8vw, 68px)",
        height: "auto",
        flexShrink: 0,
      }}
    >
      <path
        d="M60 8 C90 8 106 32 104 68 L98 102 C95 118 79 132 60 132 C41 132 25 118 22 102 L16 68 C14 32 30 8 60 8 Z"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M22 46 L52 58 L54 44 M98 46 L68 58 L66 44"
        stroke="#FF7A00"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 60 L50 67 L46 77 L27 72 Z"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M92 60 L70 67 L74 77 L93 72 Z"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M60 56 L51 86 L69 86 Z"
        stroke="#FF7A00"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M36 102 L84 102 L79 115 L41 115 Z"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: "transparent",
        borderTop: "1px solid rgba(255,255,255,0.16)",
        padding: "clamp(40px, 6vw, 72px) 0 clamp(28px, 4vw, 44px)",
      }}
    >
      {/* Pure Outline Kinetic Marquee — Mask Outline + VHX + Doomsday + Services moving together */}
      <div className="w-full overflow-hidden">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "max-content",
            whiteSpace: "nowrap",
            animation: "tickerScroll 30s linear infinite",
          }}
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "clamp(28px, 4vw, 56px)",
                paddingRight: "clamp(28px, 4vw, 56px)",
                fontFamily: "var(--font-display), sans-serif",
                fontSize: "clamp(42px, 7.5vw, 108px)",
                fontWeight: 900,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                lineHeight: 1.05,
              }}
            >
              {maskOutline}
              <span style={strokeOrange}>VHX Services</span>
              <span style={strokeWhite}>Doomsday</span>
              <span style={strokeOrange}>Portfolio Showcase</span>
              <span style={strokeWhite}>If Services Need, Call VHX</span>
            </div>
          ))}
        </div>
      </div>

      {/* Minimal White Copyright Notice */}
      <div
        className="max-w-7xl mx-auto"
        style={{
          marginTop: "clamp(28px, 4vw, 44px)",
          padding: "20px clamp(20px, 5vw, 48px) 0",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "clamp(11px, 1.15vw, 13px)",
            fontWeight: 600,
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.88)",
            letterSpacing: "0.02em",
          }}
        >
          © 2026 VHX. Fan-made promotional tribute — not affiliated with, sponsored, or endorsed by
          Marvel Studios or The Walt Disney Company. All character names, logos, and trademarks
          belong to their respective copyright owners.
        </p>
      </div>
    </footer>
  );
}
