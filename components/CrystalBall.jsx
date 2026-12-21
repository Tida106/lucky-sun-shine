// 水色の水晶玉＋キラキラ（装飾用）。絵文字の🔮が黒っぽく見えるため、SVGで描く。
const spark = (cx, cy, r) =>
  `M${cx} ${cy - r}L${cx + r * 0.22} ${cy - r * 0.22}L${cx + r} ${cy}L${cx + r * 0.22} ${cy + r * 0.22}L${cx} ${cy + r}L${cx - r * 0.22} ${cy + r * 0.22}L${cx - r} ${cy}L${cx - r * 0.22} ${cy - r * 0.22}Z`;

export default function CrystalBall({ className = '' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="cb-glass" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#bfe9ff" />
          <stop offset="1" stopColor="#5bbcf0" />
        </radialGradient>
      </defs>
      <rect x="17" y="49" width="30" height="9" rx="4.5" fill="#cdbdf5" />
      <rect x="21" y="45" width="22" height="7" rx="3.5" fill="#b9a6ee" />
      <circle cx="32" cy="28" r="22" fill="url(#cb-glass)" />
      <ellipse cx="23" cy="17" rx="6" ry="3.5" transform="rotate(-35 23 17)" fill="#fff" opacity=".85" />
      <path d={spark(33, 30, 8)} fill="#fff" />
      <path d={spark(42, 22, 4)} fill="#ffd34d" />
      <path d={spark(24, 36, 3.5)} fill="#fff" />
      <path d={spark(52, 10, 4.5)} fill="#ffd34d" />
      <path d={spark(10, 14, 3.5)} fill="#ff9fc8" />
    </svg>
  );
}
