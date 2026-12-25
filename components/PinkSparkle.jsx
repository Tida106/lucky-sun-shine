// ピンクのセクション用の装飾: ふんわりした光の玉＋細かい光の粒＋少しの星（白と薄い黄色のみ）。
// 位置は固定の疑似乱数で決めるので、ビルドごとに変わらない。動きは globals.css の glitter-glow を使う。
const STAR = 'polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%)';

function makeItems() {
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
  for (let i = 0; i < 16; i++) add('glow', i % 2 ? 44 : 30, i % 2 ? 'rgba(255,255,255,.5)' : 'rgba(255,243,176,.55)', { blur: 8 });
  for (let i = 0; i < 70; i++) add('dot', i % 5 === 0 ? 5 : 3, i % 3 ? '#ffffff' : '#fff3b0');
  for (let i = 0; i < 14; i++) add('star', i % 2 ? 12 : 16, i % 2 ? '#ffffff' : '#fff3b0');
  return items;
}
const ITEMS = makeItems();

export default function PinkSparkle() {
  return (
    <div aria-hidden="true" className="pink-sparkle pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {ITEMS.map((it, i) => (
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
