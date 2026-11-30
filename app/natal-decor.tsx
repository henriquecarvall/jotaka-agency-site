// Enfeites de Natal em SVG inline (sem imagens externas).

const RED = "#c8202f";
const GOLD = "#e3b65a";
const GREEN = "#1f6b4a";

export function Snow({ count = 40 }: { count?: number }) {
  return (
    <div className="xmas-snow" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i}>{(i + 1) % 3 === 0 ? "❄" : "•"}</i>
      ))}
    </div>
  );
}

export function Lights() {
  const colors = [RED, GOLD, GREEN, "#f4f1e8"];
  return (
    <svg className="xmas-lights" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 8 Q 75 40 150 8 T 300 8 T 450 8 T 600 8 T 750 8 T 900 8 T 1050 8 T 1200 8" fill="none" stroke="#2c3b2f" strokeWidth="2" />
      {Array.from({ length: 24 }, (_, i) => {
        const x = 25 + i * 50;
        const y = 8 + 20 * Math.sin(((x % 150) / 150) * Math.PI);
        return (
          <g key={i} className="xmas-bulb" style={{ animationDelay: `${(i % 4) * 0.4}s` }}>
            <rect x={x - 3} y={y} width="6" height="6" rx="1" fill="#2c3b2f" />
            <ellipse cx={x} cy={y + 14} rx="6" ry="9" fill={colors[i % 4]} />
          </g>
        );
      })}
    </svg>
  );
}

export function Ornaments() {
  const items = [
    { x: 30, len: 120, r: 22, c: RED },
    { x: 95, len: 70, r: 16, c: GOLD },
    { x: 150, len: 160, r: 26, c: GREEN },
    { x: 210, len: 95, r: 18, c: RED },
  ];
  return (
    <svg className="xmas-ornaments" viewBox="0 0 240 200" aria-hidden="true">
      {items.map((o, i) => (
        <g key={i} className="xmas-swing" style={{ transformOrigin: `${o.x}px 0px`, animationDelay: `${i * 0.5}s` }}>
          <line x1={o.x} y1="0" x2={o.x} y2={o.len} stroke={GOLD} strokeWidth="1.2" />
          <rect x={o.x - 5} y={o.len - 4} width="10" height="7" rx="2" fill={GOLD} />
          <circle cx={o.x} cy={o.len + o.r} r={o.r} fill={o.c} />
          <path d={`M${o.x - o.r * 0.9} ${o.len + o.r} Q ${o.x} ${o.len + o.r + 8} ${o.x + o.r * 0.9} ${o.len + o.r}`} stroke="#fff" strokeOpacity=".55" strokeWidth="2" fill="none" />
          <circle cx={o.x - o.r * 0.35} cy={o.len + o.r * 0.6} r={o.r * 0.18} fill="#fff" opacity=".6" />
        </g>
      ))}
    </svg>
  );
}

export function Tree() {
  return (
    <svg className="xmas-tree" viewBox="0 0 200 240" aria-hidden="true">
      <polygon points="100,18 40,110 160,110" fill={GREEN} />
      <polygon points="100,60 28,170 172,170" fill="#185a3d" />
      <polygon points="100,110 16,220 184,220" fill="#134a32" />
      <rect x="88" y="218" width="24" height="20" rx="3" fill="#7a4a2a" />
      <path d="M58 100 Q100 125 140 98 M44 160 Q100 190 156 158" stroke={GOLD} strokeWidth="3" fill="none" strokeDasharray="2 7" strokeLinecap="round" />
      {[[70, 135, RED], [130, 128, GOLD], [100, 85, RED], [60, 195, GOLD], [140, 192, RED], [100, 160, "#f4f1e8"]].map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill={c as string} />
      ))}
      <path className="xmas-star" d="M100 0 L106 14 L121 14 L109 23 L113 38 L100 29 L87 38 L91 23 L79 14 L94 14 Z" fill={GOLD} />
    </svg>
  );
}

export function Gift({ color = RED, ribbon = GOLD }: { color?: string; ribbon?: string }) {
  return (
    <svg className="xmas-gift" viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="40" width="76" height="56" rx="4" fill={color} />
      <rect x="6" y="28" width="88" height="16" rx="3" fill={color} />
      <rect x="44" y="28" width="12" height="68" fill={ribbon} />
      <path d="M50 28 C 30 6, 14 22, 48 28 M50 28 C 70 6, 86 22, 52 28" stroke={ribbon} strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Holly({ className = "" }: { className?: string }) {
  return (
    <svg className={`xmas-holly ${className}`} viewBox="0 0 120 80" aria-hidden="true">
      <path d="M60 40 C 40 10, 18 20, 4 14 C 14 26, 8 34, 18 40 C 10 46, 16 56, 6 64 C 24 60, 42 66, 60 40 Z" fill={GREEN} />
      <path d="M60 40 C 80 10, 102 20, 116 14 C 106 26, 112 34, 102 40 C 110 46, 104 56, 114 64 C 96 60, 78 66, 60 40 Z" fill="#185a3d" />
      <circle cx="54" cy="44" r="8" fill={RED} />
      <circle cx="66" cy="44" r="8" fill={RED} />
      <circle cx="60" cy="34" r="8" fill="#d9353f" />
    </svg>
  );
}
