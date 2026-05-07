/* Swipe deck — stacked brand cards with explicit Save / Not for me buttons.
   Plus brand detail peek (expanded card) and recap screen.
*/

const SwipeDeck = ({ variant, surface, onComplete, onBackToIntro, swipeState, setSwipeState }) => {
  const { idx, decisions, confettiKey } = swipeState;
  const [exiting, setExiting] = useState(null);
  const [peeked, setPeeked] = useState(null);

  const brands = window.BRANDS;
  const isMobile = surface === "mobile";
  const total = brands.length;
  const current = brands[idx];

  const handleChoice = (choice) => {
    if (exiting) return;
    setExiting(choice);
    setSwipeState(s => ({ ...s, confettiKey: choice === "save" ? s.confettiKey + 1 : s.confettiKey }));
    setTimeout(() => {
      const newDecisions = decisions.concat({ brandId: current.id, choice });
      if (idx + 1 >= total) {
        setSwipeState(s => ({ ...s, decisions: newDecisions }));
        setTimeout(() => onComplete(newDecisions), 200);
      } else {
        setSwipeState(s => ({ ...s, decisions: newDecisions, idx: idx + 1 }));
      }
      setExiting(null);
    }, 360);
  };

  const bg = "#385762";
  const fg = "#FBF8F3";
  const muted = "rgba(251,248,243,0.6)";

  // ─── DESKTOP: wrapped in home-page chrome, dark hero panel ───
  if (!isMobile) {
    return (
      <div style={{
        position: "relative", background: "#385762", color: fg,
        fontFamily: "Poppins", display: "flex", flexDirection: "column",
      }}>
        {/* DARK DROP PANEL — content-sized, no nested chrome */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ background: "#385762", color: "#FBF8F3", padding: "28px 36px 32px", display: "flex", flexDirection: "column", position: "relative" }}>
            <Header variant={variant} surface={surface} idx={idx} total={total}
              decisions={decisions} onBack={onBackToIntro}/>

            <div style={{
              marginTop: 14, position: "relative",
              display: "flex", justifyContent: "center",
            }}>
              <Confetti trigger={confettiKey > 0 ? confettiKey : null}/>
              <div style={{
                width: "100%", maxWidth: 1100, position: "relative",
              }}>
                {brands.slice(idx, idx+2).map((b, i) => (
                  <BrandCardDesktop key={b.id} brand={b} depth={i} isTop={i===0}
                    exiting={i===0 ? exiting : null}/>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 32 }}>
              <CTAButton variant="experimental" kind="skip" onClick={() => handleChoice("skip")} surface={surface}/>
              <CTAButton variant="experimental" kind="save" onClick={() => handleChoice("save")} surface={surface}/>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── MOBILE: keep card-stack with peek ───
  return (
    <div style={{
      position: "relative", background: bg, color: fg,
      fontFamily: "Poppins", display: "flex", flexDirection: "column",
      padding: "16px 16px 20px", minHeight: 560,
    }}>
      <Header variant={variant} surface={surface} idx={idx} total={total}
        decisions={decisions} onBack={onBackToIntro}/>

      <div style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", marginTop: 12, minHeight: 380,
      }}>
        <Confetti trigger={confettiKey > 0 ? confettiKey : null}/>
        {brands.slice(idx, idx+3).map((b, i) => (
          <BrandCard key={b.id} brand={b} depth={i} isTop={i === 0}
            exiting={i === 0 ? exiting : null}
            variant={variant} surface={surface}
            onPeek={() => i === 0 && setPeeked(b)}/>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20 }}>
        <CTAButton variant="experimental" kind="skip" onClick={() => handleChoice("skip")} surface={surface}/>
        <CTAButton variant="experimental" kind="save" onClick={() => handleChoice("save")} surface={surface}/>
      </div>

      {peeked && (
        <BrandPeek brand={peeked} variant={variant} surface={surface}
          onClose={()=>setPeeked(null)}
          onSave={()=>{ setPeeked(null); setTimeout(()=>handleChoice("save"), 50); }}
          onSkip={()=>{ setPeeked(null); setTimeout(()=>handleChoice("skip"), 50); }}/>
      )}
    </div>
  );
};

// ── DESKTOP BRAND CARD: full info, two-column, fixed layout ──
const BrandCardDesktop = ({ brand, depth, isTop, exiting }) => {
  const offsetY = depth * 8;
  const scale = 1 - depth * 0.03;
  const opacity = depth === 0 ? 1 : 0.6;
  let exitT = "";
  if (exiting === "save") exitT = "translateX(50%) rotate(6deg)";
  if (exiting === "skip") exitT = "translateX(-50%) rotate(-6deg)";
  const fg = "#14060A"; const muted = "#666";

  return (
    <div style={{
      position: depth === 0 ? "relative" : "absolute", left: 0, right: 0, top: offsetY,
      transform: `${exitT} scale(${scale})`,
      opacity: exiting ? 0 : opacity,
      transition: "transform 360ms cubic-bezier(0.4,0,0.2,1), opacity 360ms",
      zIndex: 10 - depth, pointerEvents: isTop ? "auto" : "none",
    }}>
      <div style={{
        background: "#fff", border: "1px solid #E6E6E6", borderRadius: 16,
        boxShadow: "0 12px 32px rgba(101,122,147,0.18)",
        display: "grid", gridTemplateColumns: "1.6fr 1fr", overflow: "hidden",
      }}>
        {/* LEFT — colored band with brand title + horizontal-scroll product strip */}
        <div style={{ background: brand.avatarBg, position: "relative", display: "flex", flexDirection: "column", overflow: "hidden",
          color: brand.avatarBg === "#1A2A4A" || brand.avatarBg === "#2A4A2A" || brand.avatarBg === "#0B00F4" ? "#fff" : "#14060A" }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.18, pointerEvents: "none",
            backgroundImage: `radial-gradient(circle at 20% 30%, ${brand.palette[1]||"#fff"} 0%, transparent 45%)` }}/>
          {brand.isNew && (
            <div style={{ position: "absolute", top: 16, right: 16, padding: "4px 10px",
              background: "#0B00F4", color: "#fff", borderRadius: 999, fontSize: 11, fontWeight: 700, zIndex: 2 }}>
              New on Ankorstore
            </div>
          )}
          <div style={{ position: "relative", padding: "28px 28px 12px" }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.8 }}>{brand.category}</div>
            <h2 style={{ fontFamily: "Poppins", fontWeight: 600, fontSize: 30, letterSpacing: "-0.02em", margin: "6px 0 0", lineHeight: 1.05 }}>{brand.name}</h2>
          </div>
          <div style={{ position: "relative", padding: "12px 0 0 28px", flex: 1, display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10, opacity: 0.85 }}>
              Top 10 of {brand.productCount} products
            </div>
            <div style={{
              display: "grid", gridAutoFlow: "column", gridAutoColumns: "214px",
              gap: 10, overflowX: "auto", overflowY: "hidden",
              paddingRight: 28, paddingBottom: 14, scrollSnapType: "x mandatory", scrollbarWidth: "thin",
            }}>
              {Array.from({length: 10}).map((_, i) => (
                <div key={i} style={{ scrollSnapAlign: "start" }}>
                  <ProductTile brand={brand} idx={i} radius={10}/>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — brand info: avatar, location, description, stats, why */}
        <div style={{ padding: "24px 28px 16px", display: "flex", flexDirection: "column", gap: 14, overflow: "auto" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <Avatar brand={brand} size={48} radius={12}/>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", gap: 12, fontSize: 12, color: muted, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>{DropIcons.pin(12, muted)} {brand.location}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>{DropIcons.ig(12, muted)} {brand.handle}</span>
                </div>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.55, color: fg, opacity: 0.85, margin: 0,
              display: "-webkit-box", WebkitLineClamp: 6, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{brand.desc}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            <Stat2 icon="cart" label="Min. order" value={brand.minOrder} variant="safe"/>
            <Stat2 icon="truck" label="Delivery" value={brand.delivery} variant="safe"/>
            <Stat2 icon="pct" label="Margin" value={brand.margin} variant="safe"/>
          </div>

          <div style={{ borderTop: "1px solid #F0F0F0", paddingTop: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Why we picked them</div>
            <div style={{ fontSize: 13, color: fg, opacity: 0.85, lineHeight: 1.5 }}>{brand.pick || `Trending in ${brand.category} · matches your shop's profile`}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── HEADER ────────────────────────────────────────
// The drop banner is always dark — render the header in dark-theme colors regardless of variant.
const Header = ({ variant, surface, idx, total, decisions, onBack }) => {
  const isMobile = surface === "mobile";
  const saved = decisions.filter(d=>d.choice==="save").length;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, gap: 12 }}>
        <button onClick={onBack} title="Close" style={{
          width: 36, height: 36, borderRadius: "50%", cursor: "pointer",
          color: "#fff", background: "rgba(251,248,243,0.08)",
          border: "1px solid rgba(251,248,243,0.25)",
          display: "inline-flex", alignItems: "center", justifyContent: "center",
        }}>{DropIcons.x(16, "#fff")}</button>
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ fontSize: isMobile ? 18 : 22, fontWeight: 600, letterSpacing: "-0.02em", color: "#FBF8F3" }}>
            Brand {idx + 1} of {total}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px",
          borderRadius: 999, background: "rgba(251,248,243,0.1)",
          border: "1px solid rgba(251,248,243,0.18)",
          fontSize: 12, fontWeight: 600, color: "#FBF8F3" }}>
          {DropIcons.heart(12, "#FBF8F3", "#FBF8F3")} {saved} saved
        </div>
      </div>

      <ProgressBar done={idx} total={total} variant="experimental"/>
    </div>
  );
};

// ── BRAND CARD (the stacked card) ─────────────────
const BrandCard = ({ brand, depth, isTop, exiting, variant, surface, onPeek }) => {
  const isMobile = surface === "mobile";
  const isExp = variant === "experimental";

  // depth styling
  const offsetY = depth * (isMobile ? 8 : 10);
  const scale = 1 - depth * 0.04;
  const opacity = depth === 0 ? 1 : depth === 1 ? 0.85 : 0.55;

  // exit transform
  let exitT = "";
  if (exiting === "save") exitT = "translateX(60%) rotate(8deg)";
  if (exiting === "skip") exitT = "translateX(-60%) rotate(-8deg)";

  // colors
  const cardBg = isExp ? "#1f0d12" : "#fff";
  const cardBorder = isExp ? "1px solid rgba(251,248,243,0.08)" : "1px solid #E6E6E6";
  const fg = isExp ? "#FBF8F3" : "#14060A";
  const muted = isExp ? "rgba(251,248,243,0.6)" : "#666";

  const cardW = isMobile ? "100%" : 520;
  const cardH = isMobile ? "auto" : "auto";

  // Pick text color based on luminance of the brand color (WCAG-ish).
  const onLight = (() => {
    const hex = (brand.avatarBg || "#FFFFFF").replace("#","");
    const r = parseInt(hex.slice(0,2), 16), g = parseInt(hex.slice(2,4), 16), b = parseInt(hex.slice(4,6), 16);
    return (0.299*r + 0.587*g + 0.114*b) / 255 > 0.6;
  })();
  const headerFg = onLight ? "#14060A" : "#FBF8F3";
  const headerSub = onLight ? "rgba(20,6,10,0.65)" : "rgba(251,248,243,0.85)";

  return (
    <div style={{
      position: depth === 0 ? "relative" : "absolute", top: depth === 0 ? 0 : offsetY, width: cardW, maxWidth: "100%",
      pointerEvents: isTop ? "auto" : "none",
      transform: `${exitT} scale(${scale})`,
      opacity: exiting ? 0 : opacity,
      transition: "transform 360ms cubic-bezier(0.4,0,0.2,1), opacity 360ms",
      zIndex: 10 - depth,
    }}>
      <div style={{
        background: cardBg, border: cardBorder, borderRadius: variant === "bold" ? 24 : 16,
        boxShadow: isExp ? "0 24px 48px rgba(0,0,0,0.4)" : "0 12px 32px rgba(101,122,147,0.18)",
        overflow: "hidden",
      }}>
        {/* hero strip — desktop only */}
        {!isMobile && (
          <div style={{ position: "relative", height: 180, background: brand.avatarBg, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.15,
              backgroundImage: `radial-gradient(circle at 20% 30%, ${brand.palette[1]||"#fff"} 0%, transparent 40%)`,
            }}/>
            {brand.isNew && (
              <div style={{ position: "absolute", top: 14, right: 14, padding: "4px 10px",
                background: "#0B00F4", color: "#fff", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>
                New on Ankorstore
              </div>
            )}
            <div style={{ position: "absolute", bottom: -28, left: 24, display: "flex", alignItems: "flex-end", gap: 14 }}>
              <Avatar brand={brand} size={80} radius={16}/>
            </div>
          </div>
        )}

        {/* MOBILE — colored header (logo + category + name) */}
        {isMobile && (
          <div style={{
            position: "relative",
            background: brand.avatarBg,
            padding: "20px 20px 22px",
            display: "flex", alignItems: "center", gap: 14,
          }}>
            {brand.isNew && (
              <span style={{ position: "absolute", top: 14, right: 14, padding: "4px 10px",
                background: "#0B00F4", color: "#fff", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>
                New on Ankorstore
              </span>
            )}
            <div style={{
              width: 56, height: 56, borderRadius: 14, flex: "none",
              background: "rgba(255,255,255,0.22)",
              boxShadow: "0 6px 14px rgba(0,0,0,0.18)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: headerFg, fontFamily: "Poppins", fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em",
            }}>{brand.avatarMono || brand.name.slice(0,2).toUpperCase()}</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase", color: headerSub, marginBottom: 2 }}>
                {brand.category}
              </div>
              <h2 style={{ fontFamily: "Poppins", fontWeight: 700, fontSize: 22,
                letterSpacing: "-0.01em", color: headerFg, margin: 0, lineHeight: 1.1 }}>
                {brand.name}
              </h2>
            </div>
          </div>
        )}

        {/* body */}
        <div style={{ padding: isMobile ? "14px 16px 16px" : "40px 24px 24px" }}>
          {!isMobile && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 6 }}>
              <h2 style={{ fontFamily: "Poppins", fontWeight: 600, fontSize: 26,
                letterSpacing: "-0.01em", color: fg, margin: 0, lineHeight: 1.15 }}>
                {brand.name}
              </h2>
            </div>
          )}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, fontSize: 12, color: muted, marginBottom: 12 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              {DropIcons.pin(12, muted)} {brand.location}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              {DropIcons.ig(12, muted)} {brand.handle}
            </span>
            {!isMobile && <span>{brand.category}</span>}
          </div>

          <p style={{ fontSize: isMobile ? 13 : 14, color: fg, opacity: 0.85, lineHeight: 1.5,
            margin: "0 0 16px", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {brand.desc}
          </p>

          {/* stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 16 }}>
            <Stat2 icon="cart" label="Min. order" value={brand.minOrder} variant={variant}/>
            <Stat2 icon="truck" label="Delivery" value={brand.delivery} variant={variant}/>
            <Stat2 icon="pct" label="Margin" value={brand.margin} variant={variant}/>
          </div>

          {/* products preview */}
          <div style={{ marginTop: 4, marginBottom: 4, marginLeft: -16, marginRight: -16 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: muted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10, paddingLeft: 16 }}>
              Top 10 of {brand.productCount} products
            </div>
            <div style={{
              display: "grid", gridAutoFlow: "column", gridAutoColumns: "150px",
              gap: 12, overflowX: "auto", overflowY: "hidden",
              padding: "4px 16px 12px", scrollSnapType: "x mandatory", scrollbarWidth: "thin",
            }}>
              {Array.from({length: 10}).map((_, i) => (
                <div key={i} style={{ scrollSnapAlign: "start" }}>
                  <ProductTile brand={brand} idx={i} radius={10} w={150} h={200}/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── STAT (inside card) ────────────────────────────
const Stat2 = ({ icon, label, value, variant }) => {
  const isExp = variant === "experimental";
  return (
    <div style={{
      background: isExp ? "rgba(251,248,243,0.05)" : "#F9F9F9",
      borderRadius: 8, padding: "8px 10px",
      display: "flex", alignItems: "center", gap: 8,
    }}>
      <div style={{ width: 28, height: 28, borderRadius: 6, background: isExp ? "rgba(251,248,243,0.08)" : "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
        {DropIcons[icon](14, isExp ? "#D3FD51" : "#557566")}
      </div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: 9, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          color: isExp ? "rgba(251,248,243,0.55)" : "#999" }}>{label}</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: isExp ? "#FBF8F3" : "#14060A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{value}</div>
      </div>
    </div>
  );
};

// ── CTA BUTTONS ──────────────────────────────────
const CTAButton = ({ kind, variant, onClick, surface }) => {
  const [hover, setHover] = useState(false);
  const isExp = variant === "experimental";
  const isMobile = surface === "mobile";

  if (kind === "peek") {
    return (
      <button onClick={onClick}
        onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
        style={{
          width: 48, height: 48, borderRadius: "50%", border: 0, cursor: "pointer",
          background: isExp ? "rgba(251,248,243,0.08)" : "#fff",
          color: isExp ? "#FBF8F3" : "#14060A",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: isExp ? "none" : "0 4px 12px rgba(0,0,0,0.06)",
          border: isExp ? "1px solid rgba(251,248,243,0.15)" : "1px solid #E6E6E6",
          opacity: hover ? 0.8 : 1, transition: "opacity 120ms",
        }} title="See full brand">
        {DropIcons.arrow(16, isExp ? "#FBF8F3" : "#14060A")}
      </button>
    );
  }

  const isSave = kind === "save";
  const bg = isSave
    ? "#fff"
    : isExp ? "rgba(251,248,243,0.08)" : "#fff";
  const fg = isSave
    ? "#14060A"
    : isExp ? "#FBF8F3" : "#14060A";
  const border = isSave ? "none" : isExp ? "1px solid rgba(251,248,243,0.2)" : "1px solid #14060A";

  return (
    <button onClick={onClick}
      onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      style={{
        height: 56, padding: isMobile ? "0 18px" : "0 28px", borderRadius: 999, border, cursor: "pointer",
        background: bg, color: fg, fontWeight: 600, fontSize: 15, fontFamily: "Poppins",
        display: "inline-flex", alignItems: "center", gap: 10, minWidth: isMobile ? 0 : 160,
        justifyContent: "center", opacity: hover ? 0.85 : 1, transition: "opacity 120ms, transform 120ms",
        transform: hover ? "translateY(-1px)" : "translateY(0)",
      }}>
      {isSave ? DropIcons.heart(16, hover ? "#E11D48" : "#14060A", hover ? "#E11D48" : "#14060A") : DropIcons.x(16, fg)}
      <span>{isSave ? "Save brand" : "Not for me"}</span>
    </button>
  );
};

// ── BRAND PEEK MODAL ─────────────────────────────
const BrandPeek = ({ brand, variant, surface, onClose, onSave, onSkip }) => {
  const isMobile = surface === "mobile";
  const isExp = variant === "experimental";
  const bg = isExp ? "#1f0d12" : "#fff";
  const fg = isExp ? "#FBF8F3" : "#14060A";
  const muted = isExp ? "rgba(251,248,243,0.65)" : "#666";

  return (
    <div onClick={onClose} style={{
      position: "absolute", inset: 0, background: "rgba(20,6,10,0.6)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 100, padding: isMobile ? 0 : 24, animation: "fade-in 200ms",
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        background: bg, color: fg, borderRadius: isMobile ? "16px 16px 0 0" : 16,
        width: isMobile ? "100%" : 600, maxWidth: "100%",
        maxHeight: isMobile ? "92%" : "94%", overflow: "auto",
        animation: isMobile ? "slide-up 300ms cubic-bezier(0.4,0,0.2,1)" : "pop 240ms cubic-bezier(0.34,1.56,0.64,1)",
        position: isMobile ? "absolute" : "static", bottom: isMobile ? 0 : "auto", left: 0, right: 0,
      }}>
        {/* sticky close */}
        <div style={{ position: "sticky", top: 0, zIndex: 5, background: bg, padding: "12px 16px",
          display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: isExp ? "1px solid rgba(251,248,243,0.08)" : "1px solid #F0F0F0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar brand={brand} size={36} radius={10}/>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{brand.name}</div>
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: "50%", border: 0, cursor: "pointer",
            background: isExp ? "rgba(251,248,243,0.08)" : "#F0F0F0", color: fg,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>{DropIcons.x(14, fg)}</button>
        </div>

        <div style={{ padding: 20 }}>
          {/* hero */}
          <div style={{ height: 140, background: brand.avatarBg, borderRadius: 12, marginBottom: 16, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.2,
              backgroundImage: `radial-gradient(circle at 70% 50%, ${brand.palette[1]||"#fff"} 0%, transparent 50%)` }}/>
            <div style={{ position: "absolute", bottom: 12, left: 16, color: brand.avatarBg === "#1A2A4A" || brand.avatarBg === "#2A4A2A" || brand.avatarBg === "#0B00F4" ? "#fff" : "#14060A" }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.8 }}>{brand.category}</div>
              <div style={{ fontFamily: "Poppins", fontSize: 22, fontWeight: 600, letterSpacing: "-0.01em" }}>{brand.name}</div>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, fontSize: 12, color: muted, marginBottom: 14 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>{DropIcons.pin(12, muted)} {brand.location}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>{DropIcons.ig(12, muted)} {brand.handle}</span>
          </div>

          <p style={{ fontSize: 14, lineHeight: 1.55, color: fg, opacity: 0.85, margin: "0 0 18px" }}>{brand.desc}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 22 }}>
            <Stat2 icon="cart" label="Min. order" value={brand.minOrder} variant={variant}/>
            <Stat2 icon="truck" label="Delivery" value={brand.delivery} variant={variant}/>
            <Stat2 icon="pct" label="Margin" value={brand.margin} variant={variant}/>
          </div>

          <div style={{ fontSize: 12, fontWeight: 600, color: muted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
            All {brand.productCount} products
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 8 }}>
            {[0,1,2,3,4,5].map(i => (<ProductTile key={i} brand={brand} idx={i} radius={8}/>))}
          </div>
        </div>

        {/* sticky footer */}
        <div style={{ position: "sticky", bottom: 0, background: bg, padding: 16,
          borderTop: isExp ? "1px solid rgba(251,248,243,0.08)" : "1px solid #F0F0F0",
          display: "flex", gap: 10 }}>
          <button onClick={onSkip} style={{
            flex: 1, height: 48, borderRadius: 999, cursor: "pointer",
            background: "transparent", color: fg, fontFamily: "Poppins", fontWeight: 600, fontSize: 14,
            border: isExp ? "1px solid rgba(251,248,243,0.2)" : "1px solid #14060A",
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>{DropIcons.x(14, fg)} Not for me</button>
          <button onClick={onSave} style={{
            flex: 1.4, height: 48, borderRadius: 999, border: 0, cursor: "pointer",
            background: "#fff", color: "#385762", fontFamily: "Poppins", fontWeight: 600, fontSize: 14,
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>{DropIcons.heart(14, "#385762", "#385762")} Save brand</button>
        </div>
      </div>
    </div>
  );
};

window.SwipeDeck = SwipeDeck;
