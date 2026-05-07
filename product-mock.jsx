// Visual product placeholder — drawn shapes, not emoji, in Ankorstore warm tones
// Each "image" is a procedural SVG mock of a product silhouette.

const ProductMock = ({ kind, bg, accent, label }) => {
  const shapes = {
    bottle: (
      <g>
        <rect x="38" y="14" width="14" height="10" rx="1" fill="#1a1a1a" />
        <path d="M 36 24 L 36 36 Q 36 40 38 42 L 38 78 Q 38 82 42 82 L 48 82 Q 52 82 52 78 L 52 42 Q 54 40 54 36 L 54 24 Z" fill={accent} />
        <rect x="38" y="48" width="14" height="20" fill="#fbf8f3" opacity="0.95"/>
        <rect x="40" y="52" width="10" height="2" fill={accent} opacity="0.5"/>
      </g>
    ),
    jar: (
      <g>
        <rect x="32" y="18" width="26" height="6" rx="1" fill="#1a1a1a" />
        <rect x="30" y="24" width="30" height="58" rx="3" fill={accent} opacity="0.85" />
        <rect x="34" y="40" width="22" height="28" fill="#fbf8f3" />
        <text x="45" y="58" textAnchor="middle" fontSize="5" fill={accent} fontWeight="700" fontFamily="Poppins">{(label||"").split(" ")[0]?.toUpperCase().slice(0,8)}</text>
      </g>
    ),
    candle: (
      <g>
        <rect x="32" y="32" width="26" height="50" rx="2" fill={accent} opacity="0.18" stroke={accent} strokeWidth="1.5"/>
        <rect x="36" y="48" width="18" height="22" fill={accent} opacity="0.9"/>
        <line x1="45" y1="32" x2="45" y2="26" stroke="#1a1a1a" strokeWidth="1"/>
        <ellipse cx="45" cy="24" rx="2" ry="3" fill="#FFB347"/>
      </g>
    ),
    pouch: (
      <g>
        <path d="M 30 22 L 60 22 L 58 82 L 32 82 Z" fill="#fbf8f3" stroke={accent} strokeWidth="1.5"/>
        <rect x="36" y="28" width="18" height="6" fill={accent} />
        <circle cx="45" cy="55" r="10" fill={accent} opacity="0.25"/>
        <circle cx="45" cy="55" r="6" fill={accent}/>
      </g>
    ),
    glass: (
      <g>
        <path d="M 34 28 Q 34 60 40 70 L 40 78 L 50 78 L 50 70 Q 56 60 56 28 Z" fill={accent} opacity="0.3" stroke={accent} strokeWidth="1.2"/>
        <ellipse cx="45" cy="30" rx="11" ry="2" fill={accent} opacity="0.5"/>
      </g>
    ),
    book: (
      <g>
        <rect x="28" y="22" width="34" height="58" rx="2" fill={accent} />
        <rect x="32" y="28" width="26" height="46" fill="#fbf8f3" opacity="0.95"/>
        <line x1="36" y1="40" x2="54" y2="40" stroke={accent} strokeWidth="1"/>
        <line x1="36" y1="46" x2="50" y2="46" stroke={accent} strokeWidth="1" opacity="0.6"/>
        <line x1="36" y1="52" x2="52" y2="52" stroke={accent} strokeWidth="1" opacity="0.6"/>
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 90 100" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect width="90" height="100" fill={bg}/>
      {shapes[kind] || shapes.jar}
    </svg>
  );
};

window.ProductMock = ProductMock;
