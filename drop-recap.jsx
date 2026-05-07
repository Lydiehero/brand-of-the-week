/* Recap — end-of-deck summary screen */

const RecapScreen = ({ variant, surface, decisions, onRestart, onClose }) => {
  const isMobile = surface === "mobile";
  const isExp = variant === "experimental";
  const brands = window.BRANDS;
  const saved = decisions.filter(d=>d.choice==="save");
  const skipped = decisions.filter(d=>d.choice==="skip");

  // Recap always renders on a dark background to match the surrounding drop banner.
  const bg = "#385762";
  const fg = "#FBF8F3";
  const muted = "rgba(251,248,243,0.6)";

  const savedBrands = saved.map(d => brands.find(b => b.id === d.brandId));

  // Persist completion so the home dashboard knows the drop is done
  React.useEffect(() => {
    try {
      const savedSummary = saved.map(d => {
        const b = brands.find(x => x.id === d.brandId);
        return { id: b.id, name: b.name, location: b.location, avatarBg: b.avatarBg, avatarMono: b.avatarMono };
      });
      localStorage.setItem("ankor_drop_status", JSON.stringify({
        completed: true,
        week: 19,
        completedAt: Date.now(),
        savedCount: saved.length,
        skippedCount: skipped.length,
        total: decisions.length,
        savedBrands: savedSummary,
      }));
    } catch {}
  }, []);

  const goHome = () => {
    try { sessionStorage.setItem("ankor_drop_just_completed", "1"); } catch {}
    if (typeof onClose === "function") onClose();
    else window.location.href = "Ankorstore Home with Drop.html";
  };

  return (
    <div style={{
      position: "relative", background: bg, color: fg,
      fontFamily: "Poppins", padding: isMobile ? "24px 16px" : "32px 36px",
      display: "flex", flexDirection: "column", justifyContent: "center",
      minHeight: isMobile ? 360 : 420,
    }}>
      {/* celebrate header — compact, single block */}
      <div style={{ textAlign: "center", marginBottom: 12 }}>
        <h1 style={{
          fontFamily: "Poppins", fontWeight: 600, letterSpacing: "-0.02em",
          fontSize: isMobile ? 26 : 36, lineHeight: 1.1, margin: 0, color: fg,
        }}>
          {saved.length === 0 ? "Tough crowd this week." :
           saved.length === 1 ? "One keeper." :
           saved.length >= 4 ? `${saved.length} keepers — strong drop.` :
           `${saved.length} keepers, nice picks.`}
        </h1>
        <div style={{ marginTop: 10, fontSize: 14, color: muted,
          display: "inline-flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
          <span><strong style={{ color: fg }}>{saved.length}</strong> saved</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span><strong style={{ color: fg }}>{skipped.length}</strong> skipped</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span><strong style={{ color: fg }}>{decisions.length}/{brands.length}</strong> discovered</span>
        </div>
      </div>

      {/* saved brands — tight 2-col list with scroll */}
      {savedBrands.length > 0 && (
        <div style={{ maxWidth: 720, margin: "0 auto 12px", width: "100%" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: muted, marginBottom: 8,
            textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Saved to your brands
          </div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
            gap: 6, maxHeight: 132, overflowY: "auto", paddingRight: 4 }}>
            {savedBrands.map(b => (
              <div key={b.id} style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "rgba(251,248,243,0.04)",
                border: "1px solid rgba(251,248,243,0.08)",
                borderRadius: 10, padding: "6px 8px",
              }}>
                <Avatar brand={b} size={32} radius={8}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: fg, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{b.name}</div>
                  <div style={{ fontSize: 11, color: muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{b.location} · {b.productCount} products</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* footer actions */}
      <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 10, justifyContent: "center" }}>
        <button onClick={onRestart} style={{
          height: 38, padding: "0 18px", borderRadius: 999, cursor: "pointer",
          background: "transparent", color: fg, fontFamily: "Poppins", fontWeight: 600, fontSize: 13,
          border: "1px solid rgba(251,248,243,0.25)",
        }}>Replay this drop</button>
        <button onClick={goHome} style={{
          height: 38, padding: "0 22px", borderRadius: 999, border: 0, cursor: "pointer",
          background: "#fff", color: "#14060A",
          fontFamily: "Poppins", fontWeight: 700, fontSize: 13,
          display: "inline-flex", alignItems: "center", gap: 8, justifyContent: "center",
        }}>
          Close {DropIcons.x(13, "#14060A")}
        </button>
      </div>
    </div>
  );
};

const StatCol = ({ value, label, accent, muted, fg, divider }) => (
  <div style={{
    padding: "4px 8px",
    borderLeft: divider ? `1px solid ${divider}` : "none",
    textAlign: "center",
  }}>
    <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, color: accent || fg }}>{value}</div>
    <div style={{ fontSize: 10, fontWeight: 600, color: muted, textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 4 }}>{label}</div>
  </div>
);

const XPRow = ({ label, value, muted, highlight, accent }) => (
  <div style={{
    background: highlight ? `${accent}20` : "transparent",
    border: highlight ? `1px solid ${accent}40` : "1px solid transparent",
    borderRadius: 8, padding: "8px 10px",
  }}>
    <div style={{ fontSize: 10, fontWeight: 600, color: muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
    <div style={{ fontSize: 16, fontWeight: 700, color: highlight ? accent : "inherit" }}>{value}</div>
  </div>
);

window.RecapScreen = RecapScreen;
