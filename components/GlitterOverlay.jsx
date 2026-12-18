// ヒーローカード用のグリッター（レインボー）。文字に重ならない場所だけに置く。
// 位置は固定の疑似乱数（サーバー/クライアントで同じ）。
const COLORS = ['#ff5a5f', '#ff9f1c', '#ffd60a', '#4cd964', '#2fc4e8', '#5b7cfa', '#b46cf5', '#ff6fb5'];

// 全画面で空いている場所：左右の端と、いちばん下の帯
const okBase = (x, y) => x < 6 || x > 94 || y > 93;
// PCだけ増やす場所：上の左右の角、見出し左右の余白
const okDesk = (x, y) => x < 9 || x > 91 || (y < 13 && (x < 24 || x > 76)) || (y < 27 && (x < 12 || x > 88)) || y > 93;

function build() {
  let s = 5;
  const r = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const pick = (ok) => {
    let x, y, n = 0;
    do {
      x = r() * 96 + 1;
      y = r() * 94 + 2;
      n++;
    } while (!ok(x, y) && n < 500);
    return [x, y];
  };
  const items = [];
  let k = 0;
  const add = (flare, desk) => {
    const [x, y] = pick(desk ? okDesk : okBase);
    const size = flare ? 11 + Math.round(r() * 9) : r() > 0.5 ? 18 + Math.round(r() * 12) : 11 + Math.round(r() * 7);
    items.push({ flare, desk, size, x, y, color: COLORS[(flare ? k++ * 3 : k++) % COLORS.length], delay: (r() * 3).toFixed(2) });
  };
  for (let i = 0; i < 10; i++) add(false, false);
  for (let i = 0; i < 6; i++) add(true, false);
  for (let i = 0; i < 16; i++) add(false, true);
  for (let i = 0; i < 12; i++) add(true, true);
  return items;
}
const ITEMS = build();

export default function GlitterOverlay() {
  return (
    <div aria-hidden="true" className="glitter pointer-events-none absolute inset-0 z-0">
      {ITEMS.map((g, i) => {
        const pos = {
          width: g.size,
          height: g.size,
          left: `calc(${g.x.toFixed(1)}% - ${g.size / 2}px)`,
          top: `calc(${g.y.toFixed(1)}% - ${g.size / 2}px)`,
          animationDelay: `${g.delay}s`,
        };
        const desk = g.desk ? ' glitter-desk' : '';
        // 光る形は、影（光）を切り抜きで消さないよう外側の枠に付ける
        return g.flare ? (
          <span key={i} className={`glitter-glow${desk}`} style={{ ...pos, filter: `drop-shadow(0 0 4px ${g.color})` }}>
            <span className="glitter-flare" style={{ background: g.color }} />
          </span>
        ) : (
          <span key={i} className={`glitter-star${desk}`} style={{ ...pos, background: g.color }} />
        );
      })}
    </div>
  );
}
