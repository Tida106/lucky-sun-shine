// ピンクのセクション用の装飾: ふんわりした光の玉＋細かい光の粒＋少しの星（白と薄い黄色のみ）。
// 位置は固定の疑似乱数で決めるので、ビルドごとに変わらない。動きは globals.css の glitter-glow を使う。
const STAR = 'polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%)';

function makeItems(variant) {
  let seed = 11;
  const r = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const items = [];
  const add = (kind, size, color, extra = {}) =>
    items.push({
      kind,
      size,
      color,
      left: (r() * 98).toFixed(1) + '%',
      top: (r() * 97).toFixed(1) + '%',
      delay: (r() * 2.8).toFixed(2) + 's',
      ...extra,
    });
  if (variant === 'flow') {
    // 左下から右上へ、気が流れるように連なる（風水セクション用）
    for (let i = 0; i < 48; i++) {
      const t = r();
      const left = (4 + t * 92).toFixed(1) + '%';
      const top = Math.min(96, Math.max(2, 88 - t * 74 + (r() - 0.5) * 34)).toFixed(1) + '%';
      const delay = (r() * 2.8).toFixed(2) + 's';
      const sz = r() < 0.45 ? 14 : r() < 0.6 ? 20 : 28;
      items.push({ kind: 'star', size: sz, color: r() < 0.5 ? '#fff4b8' : '#ffeaa0', left, top, delay, strong: true });
    }
    return items;
  }
  if (variant === 'milky') {
    // 天の川風: 左下から右上へ流れる星の帯（光の帯は描画側で追加）
    const cols = ['#ffeaa0', '#ffffff', '#c9b6ff', '#ffeaa0', '#a9cfff'];
    for (let i = 0; i < 90; i++) {
      const t = r();
      const top = Math.max(2, Math.min(94, 82 - t * 62 + (r() - 0.5) * 26));
      items.push({
        kind: 'star',
        size: i % 4 === 0 ? 26 : i % 4 === 1 ? 17 : 11,
        color: cols[Math.floor(r() * 5)],
        left: (t * 100).toFixed(1) + '%',
        top: top.toFixed(1) + '%',
        delay: (r() * 2.8).toFixed(2) + 's',
        glow: true,
      });
    }
    return items;
  }
  if (variant === 'gift') {
    // 贈り物セクション用: 白＋薄い黄色のキラキラ（リボン・ハートは別途SVGで配置）
    for (let i = 0; i < 40; i++) add('star', i % 3 === 0 ? 14 : i % 3 === 1 ? 20 : 28, i % 2 ? '#ffffff' : '#ffeaa0', { strong: true });
    return items;
  }
  if (variant === 'dust') {
    for (let i = 0; i < 50; i++) add('star', i % 3 === 0 ? 14 : i % 3 === 1 ? 20 : 28, i % 3 === 1 ? '#ffffff' : '#ffeaa0', { strong: true });
    return items;
  }
  for (let i = 0; i < 16; i++) add('glow', i % 2 ? 44 : 30, i % 2 ? 'rgba(255,255,255,.5)' : 'rgba(255,243,176,.55)', { blur: 8 });
  for (let i = 0; i < 70; i++) add('dot', i % 5 === 0 ? 5 : 3, i % 3 ? '#ffffff' : '#fff3b0');
  for (let i = 0; i < 14; i++) add('star', i % 2 ? 12 : 16, i % 2 ? '#ffffff' : '#fff3b0');
  return items;
}
const ITEMS = makeItems('pink');
// 大きな光の靄（ピンクのセクション用）。x,y は%、w,h は px
const HAZE = Array.from({ length: 24 }, (_, i) => [
  [14, 78, 30, 62, 20, 90, 46, 8][i % 8] + ((i * 7) % 5),
  3 + i * 4.1,
  520 + ((i * 53) % 4) * 90,
  360 + ((i * 37) % 4) * 70,
  [0.85, 0.8, 0.9, 0.75][i % 4],
  i % 3 === 1 ? '255,244,200' : '255,255,255',
]);
const DUST = makeItems('dust');
const FLOW = makeItems('flow');
const GIFT = makeItems('gift');
const MILKY = makeItems('milky');

const HEART = 'M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2 0 3.6 1.1 5.3 3.2 1.7-2.1 3.3-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z';
const DECOS = [
  { k: 'bow', left: '3%', top: '70%', size: 44, rot: -15 },
  { k: 'bow', left: '90%', top: '5%', size: 44, rot: 15 },
  { k: 'heart', left: '92%', top: '68%', size: 30, rot: 10 },
  { k: 'heart', left: '46%', top: '88%', size: 24, rot: -8 },
  { k: 'heart', left: '72%', top: '3%', size: 26, rot: 12 },
  { k: 'heart', left: '6%', top: '8%', size: 22, rot: -12 },
];

function Deco({ d }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={d.size}
      height={d.size}
      className="hidden sm:block absolute drop-shadow-[0_2px_4px_rgba(236,106,165,.35)]"
      style={{ left: d.left, top: d.top, transform: `rotate(${d.rot}deg)` }}
    >
      {d.k === 'heart' ? (
        <path d={HEART} fill="#F58BB8" />
      ) : (
        <g>
          <path d="M12 12C9 6 3 5 2.5 8.5 2 12 7 13.5 12 12z" fill="#EC6AA5" />
          <path d="M12 12c3-6 9-7 9.5-3.5C22 12 17 13.5 12 12z" fill="#EC6AA5" />
          <path d="M12 12L7 20.5l2.2.3L12 15.5l2.8 5.3 2.2-.3z" fill="#F58BB8" />
          <circle cx="12" cy="12" r="2.3" fill="#D94A8A" />
        </g>
      )}
    </svg>
  );
}

export default function PinkSparkle({ variant = 'pink' }) {
  const list = variant === 'dust' ? DUST : variant === 'flow' ? FLOW : variant === 'gift' ? GIFT : variant === 'milky' ? MILKY : ITEMS;
  return (
    <div aria-hidden="true" className="pink-sparkle pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {variant === 'milky' && (
        <>
          <span className="absolute" style={{ left: '-20%', top: '38%', width: '140%', height: 90, transform: 'rotate(-14deg)', background: 'linear-gradient(90deg,rgba(213,199,255,0),rgba(213,199,255,.75) 30%,rgba(190,215,255,.8) 60%,rgba(255,214,235,.6) 85%,rgba(255,214,235,0))', filter: 'blur(18px)' }} />
          <span className="absolute" style={{ left: '-20%', top: '42%', width: '140%', height: 32, transform: 'rotate(-14deg)', background: 'linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.9) 50%,rgba(255,255,255,0))', filter: 'blur(10px)' }} />
        </>
      )}
      {variant === 'pink' &&
        HAZE.map(([x, y, w, h, a, c], i) => (
          <span key={'h' + i} className="absolute" style={{ left: x + '%', top: y + '%', width: w, height: h, transform: 'translate(-50%,-50%)', background: `radial-gradient(closest-side,rgba(${c},${a}),rgba(${c},0))` }} />
        ))}
      {list.map((it, i) => (
        <span
          key={i}
          className={`glitter-glow ${it.kind === 'dot' ? 'hidden sm:block' : ''}`}
          style={{
            left: it.left,
            top: it.top,
            width: it.strong && it.kind === 'star' ? Math.round(it.size * 1.4) : it.size,
            height: it.strong && it.kind === 'star' ? Math.round(it.size * 1.4) : it.size,
            background: it.color,
            borderRadius: it.kind === 'star' ? 0 : '50%',
            clipPath: it.kind === 'star' ? STAR : undefined,
            filter: it.blur ? `blur(${it.blur}px)` : it.glow ? `drop-shadow(0 0 4px ${it.color})` : it.kind === 'star' ? (it.strong ? 'drop-shadow(0 0 6px rgba(255,205,80,.95)) drop-shadow(0 0 2px #fff)' : 'drop-shadow(0 0 3px rgba(255,214,90,.9))') : undefined,
            boxShadow: it.strong && it.kind === 'dot' ? `0 0 ${it.size * 2}px ${it.size / 2}px rgba(255,214,90,.85)` : undefined,
            animationDelay: it.delay,
          }}
        />
      ))}
      {variant === 'gift' && DECOS.map((d, i) => <Deco key={'d' + i} d={d} />)}
    </div>
  );
}
