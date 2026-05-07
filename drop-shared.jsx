/* Drop flow — shared logic, three visual variants
   variant: 'safe' | 'bold' | 'experimental'
   surface: 'desktop' | 'mobile'
*/

const { useState, useEffect, useRef, useMemo } = React;

// ── ICONS ─────────────────────────────────────────
const I = {
  heart: (s=16,c="currentColor",fill="none") => <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  x: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>,
  sparkle: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12 2 13.4 8.6 20 10l-6.6 1.4L12 18l-1.4-6.6L4 10l6.6-1.4L12 2z"/></svg>,
  flame: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12 2c1 4 4 5 4 9a4 4 0 0 1-8 0c0-1.5.5-2.5 1.5-3.5C8 11 8 14 8 14s-2-1-2-4c0-3 3-5 6-8z"/></svg>,
  pin: (s=14,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>,
  ig: (s=14,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill={c}/></svg>,
  cart: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h3l2 12h12l2-9H7"/></svg>,
  truck: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="13" height="11" rx="1"/><path d="M15 9h4l3 4v4h-7z"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/></svg>,
  pct: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round"><path d="M5 19 19 5"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/></svg>,
  arrow: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  back: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  lock: (s=14,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  gift: (s=16,c="currentColor") => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8s-2-5-5-5a2 2 0 0 0 0 5h5zM12 8s2-5 5-5a2 2 0 0 1 0 5h-5z"/></svg>,
};

// ── BRAND AVATAR ──────────────────────────────────
const Avatar = ({ brand, size = 48, radius = 12 }) => (
  <div style={{
    width: size, height: size, borderRadius: radius, background: brand.avatarBg,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "Poppins", fontWeight: 700, fontSize: size * 0.34,
    color: brand.avatarBg === "#1A2A4A" || brand.avatarBg === "#2A4A2A" || brand.avatarBg === "#0B00F4" ? "#fff" : "#14060A",
    flex: "none",
  }}>{brand.avatarMono}</div>
);

// ── PRODUCT TILE ──────────────────────────────────
// Real product photos by category (verified Unsplash IDs). 10 per category.
const _u = id => `https://images.unsplash.com/photo-${id}?w=400&q=80&auto=format&fit=crop`;
const CATEGORY_PHOTOS = {
  "Food & drink": [
    _u("1607920591413-4ec007e70023"), _u("1556679343-c7306c1976bc"),
    _u("1576091160550-2173dba999ef"), _u("1542838132-92c53300491e"),
    _u("1583484963886-cfe2bff2945f"), _u("1608571423902-eed4a5ad8108"),
    _u("1582213782179-e0d53f98f2ca"), _u("1607344645866-009c320b63e0"),
    _u("1605000797499-95a51c5269ae"), _u("1495556650867-99590cea3657"),
  ],
  "Natural & organic": [
    _u("1556909114-f6e7ad7d3136"), _u("1587049352846-4a222e784d38"),
    _u("1610632380989-680fe40816c6"), _u("1556228720-195a672e8a03"),
    _u("1474979266404-7eaacbcd87c5"), _u("1601000938259-9e92002320b2"),
    _u("1542223189-67a03fa0f0bd"), _u("1606925797300-0b35e9d1794e"),
    _u("1583394293214-28ded15ee548"), _u("1495556650867-99590cea3657"),
  ],
  "Home fragrance": [
    _u("1603006905003-be475563bc59"), _u("1636622433525-127afdf3662d"),
    _u("1611080541599-8c6dbde6ed28"), _u("1597481499750-3e6b22637e12"),
    _u("1547038577-da80abbc4f19"), _u("1583394293214-28ded15ee548"),
    _u("1606925797300-0b35e9d1794e"), _u("1598662957563-ee4965d4d72c"),
    _u("1611591437281-460bfbe1220a"), _u("1561181286-d3fee7d55364"),
  ],
  "Tableware": [
    _u("1513558161293-cdaf765ed2fd"), _u("1610701596007-11502861dcfa"),
    _u("1578749556568-bc2c40e68b61"), _u("1556910103-1c02745aae4d"),
    _u("1610701596061-2ecf227e85b2"), _u("1493106641515-6b5631de4bb9"),
    _u("1576091160550-2173dba999ef"), _u("1505252585461-04db1eb84625"),
    _u("1547038577-da80abbc4f19"), _u("1611080541599-8c6dbde6ed28"),
  ],
  "Stationery": [
    _u("1531346878377-a5be20888e57"), _u("1519791883288-dc8bd696e667"),
    _u("1455390582262-044cdead277a"), _u("1556679343-c7306c1976bc"),
    _u("1505252585461-04db1eb84625"), _u("1542223189-67a03fa0f0bd"),
    _u("1582213782179-e0d53f98f2ca"), _u("1611080541599-8c6dbde6ed28"),
    _u("1547038577-da80abbc4f19"), _u("1495556650867-99590cea3657"),
  ],
  "Pantry & deli": [
    _u("1474979266404-7eaacbcd87c5"), _u("1601000938259-9e92002320b2"),
    _u("1583394293214-28ded15ee548"), _u("1607920591413-4ec007e70023"),
    _u("1576091160550-2173dba999ef"), _u("1542838132-92c53300491e"),
    _u("1582213782179-e0d53f98f2ca"), _u("1495556650867-99590cea3657"),
    _u("1556228720-195a672e8a03"), _u("1605000797499-95a51c5269ae"),
  ],
  "Ceramics": [
    _u("1610701596061-2ecf227e85b2"), _u("1493106641515-6b5631de4bb9"),
    _u("1578749556568-bc2c40e68b61"), _u("1610701596007-11502861dcfa"),
    _u("1611591437281-460bfbe1220a"), _u("1556910103-1c02745aae4d"),
    _u("1547038577-da80abbc4f19"), _u("1576091160550-2173dba999ef"),
    _u("1505252585461-04db1eb84625"), _u("1561181286-d3fee7d55364"),
  ],
  "Beauty & wellness": [
    _u("1571781926291-c477ebfd024b"), _u("1556228852-80b6e5eeff06"),
    _u("1608248543803-ba4f8c70ae0b"), _u("1611080541599-8c6dbde6ed28"),
    _u("1597481499750-3e6b22637e12"), _u("1606925797300-0b35e9d1794e"),
    _u("1547038577-da80abbc4f19"), _u("1598662957563-ee4965d4d72c"),
    _u("1611591437281-460bfbe1220a"), _u("1583484963886-cfe2bff2945f"),
  ],
  "Baby & kids": [
    _u("1522771930-78848d9293e8"), _u("1519689680058-324335c77eba"),
    _u("1503944583220-79d8926ad5e2"), _u("1555252333-9f8e92e65df9"),
    _u("1607344645866-009c320b63e0"), _u("1605000797499-95a51c5269ae"),
    _u("1547038577-da80abbc4f19"), _u("1597481499750-3e6b22637e12"),
    _u("1582213782179-e0d53f98f2ca"), _u("1495556650867-99590cea3657"),
  ],
};

const ProductTile = ({ brand, idx, radius = 8, mini = false, w = 214, h = 285 }) => {
  const p = brand.productImgs[idx % brand.productImgs.length];
  const set = CATEGORY_PHOTOS[brand.category];
  const photo = set ? set[idx % set.length] : null;
  return (
    <div style={{ position: "relative", borderRadius: radius, overflow: "hidden", background: p.bg, width: w, height: h }}>
      {photo ? (
        <img src={photo} alt={p.label} loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}/>
      ) : (
        <ProductMock kind="bottle" bg={p.bg} accent={brand.palette[idx % 2] || "#14060A"} label={p.label} />
      )}
      {!mini && (
        <div style={{ position: "absolute", top: 6, left: 6, background: "#fff", color: "#14060A", padding: "2px 6px", borderRadius: 999, fontSize: 10, fontWeight: 700, fontFamily: "Poppins" }}>€ 6.25</div>
      )}
    </div>
  );
};

// ── CONFETTI ──────────────────────────────────────
const Confetti = ({ trigger }) => {
  const [bits, setBits] = useState([]);
  useEffect(() => {
    if (!trigger) return;
    const colors = ["#D3FD51","#FFD93D","#FE7F94","#0B00F4","#557566","#CE4406"];
    const newBits = Array.from({length: 28}).map((_,i) => ({
      id: trigger + "-" + i,
      left: 50 + (Math.random()-0.5)*70,
      tx: (Math.random()-0.5)*340,
      ty: -160 - Math.random()*180,
      rot: (Math.random()-0.5)*720,
      color: colors[i % colors.length],
      shape: i % 3,
      delay: Math.random()*60,
    }));
    setBits(newBits);
    const t = setTimeout(()=>setBits([]), 1400);
    return () => clearTimeout(t);
  }, [trigger]);
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible", zIndex: 50 }}>
      {bits.map(b => (
        <span key={b.id} style={{
          position: "absolute", left: `${b.left}%`, top: "50%",
          width: b.shape === 2 ? 4 : 8, height: b.shape === 2 ? 12 : 8,
          background: b.color, borderRadius: b.shape === 1 ? "50%" : 2,
          animation: `confetti-fly 1.2s cubic-bezier(0.22,0.7,0.3,1) ${b.delay}ms forwards`,
          ["--tx"]: `${b.tx}px`, ["--ty"]: `${b.ty}px`, ["--rot"]: `${b.rot}deg`,
          opacity: 0,
        }}/>
      ))}
    </div>
  );
};

// ── PROGRESS BAR ──────────────────────────────────
const ProgressBar = ({ done, total, variant }) => {
  const pct = (done/total)*100;
  const trackBg = variant === "experimental" ? "rgba(255,255,255,0.15)" : "#E6E6E6";
  const fillBg = variant === "experimental" ? "#FDB581" : variant === "bold" ? "#14060A" : "#557566";
  return (
    <div style={{ height: 6, background: trackBg, borderRadius: 999, overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, height: "100%", background: fillBg, borderRadius: 999, transition: "width 400ms cubic-bezier(0.4,0,0.2,1)" }}/>
    </div>
  );
};

window.DropIcons = I;
window.Avatar = Avatar;
window.ProductTile = ProductTile;
window.Confetti = Confetti;
window.ProgressBar = ProgressBar;
