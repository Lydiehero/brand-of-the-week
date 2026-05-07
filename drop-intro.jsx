/* Intro screen — gamified reveal "Open this week's drop"
   Three variants share the same building blocks; visual treatment differs.
*/

const IntroScreen = ({ variant, surface, onOpen, weekNum = 19, streak = 7, brandsTotal = 6 }) => {
  const [opened, setOpened] = useState(false);
  const [hover, setHover] = useState(false);
  const isMobile = surface === "mobile";

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(onOpen, 700);
  };

  // ── SAFE variant ────────────────────────────────
  if (variant === "safe") {
    return (
      <div style={{
        position: "absolute", inset: 0, background: "#FBF8F3",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: isMobile ? 24 : 48, fontFamily: "Poppins", overflow: "hidden",
      }}>
        {/* meta strip */}
        <div style={{
          position: "absolute", top: isMobile ? 20 : 32, left: 0, right: 0,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: isMobile ? "0 24px" : "0 48px", fontSize: 12, color: "#666",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 600 }}>
            {DropIcons.flame(14, "#CE4406")}
            <span>{streak}-week streak</span>
          </div>
          <div style={{ fontWeight: 600, color: "#14060A" }}>Week {weekNum} · 2026</div>
        </div>

        {/* the box */}
        <div style={{ position: "relative", width: isMobile ? 240 : 300, height: isMobile ? 240 : 300, marginBottom: 32 }}>
          <Box variant="safe" opened={opened} hover={hover} size={isMobile ? 240 : 300}/>
        </div>

        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#557566", textTransform: "uppercase", marginBottom: 12 }}>
          This week's drop
        </div>
        <h1 style={{
          fontFamily: "Poppins", fontWeight: 600, letterSpacing: "-0.02em",
          fontSize: isMobile ? 32 : 48, lineHeight: 1.05, margin: 0, marginBottom: 12,
          textAlign: "center", maxWidth: 540,
        }}>
          {brandsTotal} new brands,<br/>picked for you.
        </h1>
        <p style={{ fontSize: isMobile ? 14 : 16, color: "#666", textAlign: "center", maxWidth: 420, margin: "0 0 28px", lineHeight: 1.5 }}>
          Hand-curated each Monday based on what you stock. Save the ones you love, skip the rest — takes 2 minutes.
        </p>

        <button
          onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
          onClick={handleOpen}
          style={{
            height: 56, padding: "0 32px", borderRadius: 999, border: 0, cursor: "pointer",
            background: "#14060A", color: "#fff", fontWeight: 600, fontSize: 16, fontFamily: "Poppins",
            display: "inline-flex", alignItems: "center", gap: 10,
            transition: "opacity 120ms, transform 200ms",
            opacity: hover ? 0.85 : 1, transform: opened ? "scale(0.96)" : "scale(1)",
          }}
        >
          {DropIcons.gift(18, "#D3FD51")}
          Open this week's drop
        </button>

        <div style={{ marginTop: 24, fontSize: 12, color: "#999" }}>
          You've reviewed {(weekNum-1) * brandsTotal} brands so far · 14 saved
        </div>
      </div>
    );
  }

  // ── BOLD variant ─────────────────────────────────
  if (variant === "bold") {
    return (
      <div style={{
        position: "absolute", inset: 0, background: "#D3FD51",
        display: "flex", flexDirection: "column", padding: isMobile ? 24 : 56,
        fontFamily: "Poppins", overflow: "hidden",
      }}>
        {/* corner meta */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", background: "#14060A", color: "#D3FD51", borderRadius: 999, fontSize: 12, fontWeight: 700 }}>
            {DropIcons.flame(14, "#D3FD51")}
            {streak} weeks in a row
          </div>
          <div style={{ fontFamily: "Space Mono, monospace", fontSize: 12, fontWeight: 700, color: "#14060A", textAlign: "right", lineHeight: 1.3 }}>
            DROP №{String(weekNum).padStart(3,"0")}<br/>
            <span style={{ opacity: 0.6 }}>WK{weekNum} · 2026</span>
          </div>
        </div>

        {/* hero typography */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
            <Box variant="bold" opened={opened} hover={hover} size={isMobile ? 200 : 260}/>
          </div>
          <div style={{ position: "relative", zIndex: 2, mixBlendMode: "multiply" }}>
            <h1 style={{
              fontFamily: "Poppins", fontWeight: 700, letterSpacing: "-0.04em",
              fontSize: isMobile ? 64 : 128, lineHeight: 0.9, margin: 0,
              color: "#14060A",
            }}>
              The<br/>Drop.
            </h1>
          </div>
          <div style={{ marginTop: 24, fontSize: isMobile ? 16 : 20, color: "#14060A", fontWeight: 500, maxWidth: 460, lineHeight: 1.4 }}>
            6 independent brands, picked from 480 new applicants this week.<br/>
            <span style={{ fontWeight: 700 }}>You decide what's worth your shelf.</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 16, alignItems: isMobile ? "stretch" : "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 24, fontSize: 12, fontWeight: 600, color: "#14060A" }}>
            <Stat label="Brands" v={brandsTotal}/>
            <Stat label="To review" v={`~ 2 min`}/>
            <Stat label="Streak" v={`${streak}w`}/>
          </div>
          <button
            onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
            onClick={handleOpen}
            style={{
              height: 60, padding: "0 32px", borderRadius: 999, border: 0, cursor: "pointer",
              background: "#14060A", color: "#fff", fontWeight: 700, fontSize: 17, fontFamily: "Poppins",
              display: "inline-flex", alignItems: "center", gap: 12,
              transition: "opacity 120ms, transform 200ms",
              opacity: hover ? 0.9 : 1, transform: opened ? "scale(0.96)" : "scale(1)",
              alignSelf: isMobile ? "stretch" : "auto",
              justifyContent: "center",
            }}
          >
            Tear it open
            <span style={{ display: "inline-flex", padding: 6, borderRadius: 999, background: "#D3FD51", color: "#14060A" }}>
              {DropIcons.arrow(16, "#14060A")}
            </span>
          </button>
        </div>
      </div>
    );
  }

  // ── EXPERIMENTAL variant ────────────────────────
  return (
    <div style={{
      position: "absolute", inset: 0, background: "#14060A",
      color: "#FBF8F3", fontFamily: "Poppins", padding: isMobile ? 24 : 48,
      display: "flex", flexDirection: "column", overflow: "hidden",
    }}>
      {/* grid bg */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.07,
        backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
        backgroundSize: "40px 40px", pointerEvents: "none",
      }}/>

      {/* top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 2 }}>
        <div style={{ fontFamily: "Space Mono, monospace", fontSize: 11, opacity: 0.6, letterSpacing: "0.1em" }}>
          ANKORSTORE · CURATION DEPT
        </div>
        <div style={{ display: "flex", gap: 16, fontFamily: "Space Mono, monospace", fontSize: 11, opacity: 0.6, letterSpacing: "0.1em" }}>
          <span>WK {weekNum}</span>
          <span>·</span>
          <span>06 / 05 / 26</span>
        </div>
      </div>

      {/* hero */}
      <div style={{ flex: 1, display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: "center", justifyContent: "center", gap: isMobile ? 24 : 64, position: "relative", zIndex: 2 }}>
        <div style={{ position: "relative", width: isMobile ? 180 : 280, height: isMobile ? 180 : 280, flex: "none" }}>
          <Box variant="experimental" opened={opened} hover={hover} size={isMobile ? 180 : 280}/>
        </div>
        <div style={{ maxWidth: 520, textAlign: isMobile ? "center" : "left" }}>
          <div style={{ fontFamily: "Space Mono, monospace", fontSize: 11, color: "#D3FD51", letterSpacing: "0.18em", marginBottom: 16 }}>
            ISSUE Nº {String(weekNum).padStart(3,"0")}
          </div>
          <h1 style={{
            fontFamily: "Poppins", fontWeight: 600, letterSpacing: "-0.03em",
            fontSize: isMobile ? 44 : 76, lineHeight: 0.95, margin: 0, color: "#FBF8F3",
          }}>
            Six brands.<br/>
            <span style={{ color: "#D3FD51", fontStyle: "italic", fontWeight: 500 }}>Two minutes.</span><br/>
            Your call.
          </h1>
          <p style={{ fontSize: isMobile ? 14 : 16, color: "rgba(251,248,243,0.65)", margin: "20px 0 0", lineHeight: 1.5, maxWidth: 440 }}>
            Each Monday we hand-pick six independents matched to what your store sells.
            Stack them. Save the keepers. We learn from every swipe.
          </p>
        </div>
      </div>

      {/* bottom strip */}
      <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 20, alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", gap: 32, fontFamily: "Space Mono, monospace", fontSize: 11, color: "rgba(251,248,243,0.6)", letterSpacing: "0.1em" }}>
          <div><span style={{ color: "#FBF8F3", fontSize: 22, fontFamily: "Poppins", fontWeight: 600, letterSpacing: "-0.02em" }}>{brandsTotal}</span><br/>NEW BRANDS</div>
          <div><span style={{ color: "#FBF8F3", fontSize: 22, fontFamily: "Poppins", fontWeight: 600, letterSpacing: "-0.02em" }}>{streak}W</span><br/>STREAK</div>
          <div><span style={{ color: "#FBF8F3", fontSize: 22, fontFamily: "Poppins", fontWeight: 600, letterSpacing: "-0.02em" }}>{(weekNum-1)*brandsTotal}</span><br/>SEEN TO DATE</div>
        </div>
        <button
          onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
          onClick={handleOpen}
          style={{
            height: 56, padding: "0 28px", borderRadius: 999, border: 0, cursor: "pointer",
            background: "#D3FD51", color: "#14060A", fontWeight: 700, fontSize: 15, fontFamily: "Poppins",
            display: "inline-flex", alignItems: "center", gap: 12,
            transition: "opacity 120ms, transform 200ms",
            opacity: hover ? 0.88 : 1, transform: opened ? "scale(0.96)" : "scale(1)",
          }}
        >
          Begin selection
          {DropIcons.arrow(16, "#14060A")}
        </button>
      </div>
    </div>
  );
};

const Stat = ({ label, v }) => (
  <div>
    <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "Poppins", letterSpacing: "-0.02em" }}>{v}</div>
    <div style={{ fontSize: 11, opacity: 0.7, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{label}</div>
  </div>
);

// ── BOX (the unwrap moment) ───────────────────────
const Box = ({ variant, opened, hover, size = 280 }) => {
  // colors per variant
  const palette = {
    safe: { box: "#14060A", lid: "#1f0d12", ribbon: "#D3FD51", glow: "#D3FD51" },
    bold: { box: "#14060A", lid: "#1f0d12", ribbon: "#FBF8F3", glow: "#FBF8F3" },
    experimental: { box: "#FBF8F3", lid: "#fff", ribbon: "#D3FD51", glow: "#D3FD51" },
  }[variant];

  const lift = hover && !opened ? -6 : 0;

  return (
    <div style={{ position: "relative", width: size || "100%", height: size || "100%", margin: "0 auto" }}>
      {/* glow when opened */}
      <div style={{
        position: "absolute", inset: "20%", borderRadius: "50%",
        background: `radial-gradient(circle, ${palette.glow}88 0%, transparent 70%)`,
        opacity: opened ? 1 : 0, transition: "opacity 600ms",
        animation: opened ? "drop-glow 600ms ease-out" : "none",
      }}/>

      {/* box body */}
      <svg viewBox="0 0 200 200" style={{ position: "absolute", inset: 0, overflow: "visible", width: "100%", height: "100%" }}>
        {/* shadow */}
        <ellipse cx="100" cy="180" rx="70" ry="6" fill="#000" opacity="0.15"/>

        {/* box */}
        <g style={{ transition: "transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)", transform: `translateY(${lift}px)` }}>
          <rect x="40" y="80" width="120" height="90" rx="6" fill={palette.box}/>
          {/* ribbon vertical */}
          <rect x="92" y="80" width="16" height="90" fill={palette.ribbon} opacity="0.95"/>

          {/* lid */}
          <g style={{
            transition: "transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: opened ? "translate(0px, -90px) rotate(-12deg)" : "translate(0,0)",
            transformOrigin: "100px 80px",
          }}>
            <rect x="34" y="62" width="132" height="28" rx="4" fill={palette.lid}/>
            <rect x="34" y="62" width="132" height="6" fill={palette.box} opacity="0.6"/>
            {/* bow */}
            <g transform="translate(100, 60)">
              <ellipse cx="-12" cy="0" rx="14" ry="9" fill={palette.ribbon}/>
              <ellipse cx="12" cy="0" rx="14" ry="9" fill={palette.ribbon}/>
              <rect x="-6" y="-7" width="12" height="14" rx="2" fill={palette.ribbon}/>
              <ellipse cx="-12" cy="0" rx="6" ry="3" fill={palette.box} opacity="0.3"/>
              <ellipse cx="12" cy="0" rx="6" ry="3" fill={palette.box} opacity="0.3"/>
            </g>
          </g>

          {/* contents peek */}
          {opened && (
            <g style={{ animation: "drop-pop 500ms cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
              <circle cx="80" cy="90" r="8" fill={palette.ribbon}/>
              <rect x="100" y="86" width="14" height="8" rx="2" fill={palette.glow}/>
              <circle cx="124" cy="92" r="5" fill={palette.ribbon} opacity="0.7"/>
            </g>
          )}
        </g>

        {/* sparkles when hovering */}
        {hover && !opened && (
          <g style={{ animation: "drop-sparkle 1.4s ease-in-out infinite" }}>
            <path d="M 30 50 l 2 6 l 6 2 l -6 2 l -2 6 l -2 -6 l -6 -2 l 6 -2 z" fill={palette.glow}/>
            <path d="M 170 60 l 1.5 4 l 4 1.5 l -4 1.5 l -1.5 4 l -1.5 -4 l -4 -1.5 l 4 -1.5 z" fill={palette.glow}/>
            <path d="M 175 130 l 1 3 l 3 1 l -3 1 l -1 3 l -1 -3 l -3 -1 l 3 -1 z" fill={palette.glow}/>
          </g>
        )}
      </svg>
    </div>
  );
};

window.IntroScreen = IntroScreen;
