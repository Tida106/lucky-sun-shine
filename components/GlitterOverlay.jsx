// ヒーローカード用のグリッター。位置は固定の疑似乱数（サーバー/クライアントで同じ）。
const COLORS = ['#f5c242', '#ffd96b', '#f4a7b9', '#fff0b3', '#e0a82e'];
function build() {
  let s = 7;
  const r = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: 46 }, () => {
    const star = r() > 0.45;
    const size = star ? 8 + Math.round(r() * 10) : 3 + Math.round(r() * 4);
    return {
      star,
      size,
      left: (r() * 96 + 1).toFixed(1),
      top: (r() * 94 + 2).toFixed(1),
      color: COLORS[Math.floor(r() * COLORS.length)],
      delay: (r() * 3).toFixed(2),
    };
  });
}
const ITEMS = build();

export default function GlitterOverlay() {
  return (
    <div aria-hidden="true" className="glitter pointer-events-none absolute inset-0 z-0">
      {ITEMS.map((g, i) => (
        <span
          key={i}
          className={g.star ? 'glitter-star' : 'glitter-dot'}
          style={{
            width: g.size,
            height: g.size,
            left: `${g.left}%`,
            top: `${g.top}%`,
            background: g.color,
            animationDelay: `${g.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
