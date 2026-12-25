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
    for (let i = 0; i < 80; i++) {
      const t = r();
      const left = (4 + t * 92).toFixed(1) + '%';
      const top = Math.min(96, Math.max(2, 88 - t * 74 + (r() - 0.5) * 34)).toFixed(1) + '%';
      const delay = (r() * 2.8).toFixed(2) + 's';
      if (r() < 0.22) items.push({ kind: 'star', size: r() < 0.5 ? 12 : 16, color: r() < 0.5 ? '#ffffff' : '#f6dc8a', left, top, delay });
      else items.push({ kind: 'dot', size: r() < 0.3 ? 5 : 3, color: r() < 0.55 ? '#ffffff' : '#f3d27a', left, top, delay });
    }
    return items;
  }
  if (variant === 'dust') {
    for (let i = 0; i < 90; i++) add('dot', i % 5 === 0 ? 5 : 3, i % 3 ? '#ffffff' : '#f3d27a');
    for (let i = 0; i < 6; i++) add('star', i % 2 ? 12 : 16, i % 2 ? '#ffffff' : '#f6dc8c');
    return items;
  }
  for (let i = 0; i < 16; i++) add('glow', i % 2 ? 44 : 30, i % 2 ? 'rgba(255,255,255,.5)' : 'rgba(255,243,176,.55)', { blur: 8 });
  for (let i = 0; i < 70; i++) add('dot', i % 5 === 0 ? 5 : 3, i % 3 ? '#ffffff' : '#fff3b0');
  for (let i = 0; i < 14; i++) add('star', i % 2 ? 12 : 16, i % 2 ? '#ffffff' : '#fff3b0');
  return items;
}
const ITEMS = makeItems('pink');
const DUST = makeItems('dust');
const FLOW = makeItems('flow');

export default function PinkSparkle({ variant = 'pink' }) {
  const list = variant === 'dust' ? DUST : variant === 'flow' ? FLOW : ITEMS;
  return (
    <div aria-hidden="true" className="pink-sparkle pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {list.map((it, i) => (
        <span
          key={i}
          className={`glitter-glow ${it.kind === 'dot' ? 'hidden sm:block' : ''}`}
          style={{
            left: it.left,
            top: it.top,
            width: it.size,
            height: it.size,
            background: it.color,
            borderRadius: it.kind === 'star' ? 0 : '50%',
            clipPath: it.kind === 'star' ? STAR : undefined,
            filter: it.blur ? `blur(${it.blur}px)` : it.kind === 'star' ? 'drop-shadow(0 0 3px rgba(255,214,90,.9))' : undefined,
            animationDelay: it.delay,
          }}
        />
      ))}
    </div>
  );
}
