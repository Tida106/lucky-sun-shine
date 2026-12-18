// 冬の特集カード用の背景帯：オーロラ風のやわらかいグラデーション＋雪の結晶（装飾のみ）。
// 結晶はカードの上下の余白と、広い画面の左右の余白にだけ置き、カードには重ねない。
const FLAKES = [
  // [left, top|bottom, size, color, 表示条件]
  ['6%', { top: 10 }, 22, '#9cc7ec', ''],
  ['21%', { bottom: 10 }, 14, '#ffffff', ''],
  ['38%', { top: 8 }, 13, '#ffffff', 'hidden sm:block'],
  ['63%', { bottom: 8 }, 20, '#9cc7ec', 'hidden sm:block'],
  ['80%', { top: 12 }, 16, '#ffffff', ''],
  ['93%', { bottom: 12 }, 24, '#9cc7ec', ''],
  ['2.2%', { top: '38%' }, 20, '#ffffff', 'hidden xl:block'],
  ['3.6%', { top: '68%' }, 13, '#9cc7ec', 'hidden xl:block'],
  ['97.4%', { top: '30%' }, 22, '#9cc7ec', 'hidden xl:block'],
  ['96%', { top: '64%' }, 14, '#ffffff', 'hidden xl:block'],
];

function Flake({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="-10 -10 20 20" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round">
      <path d="M0-9V9M-7.8-4.5L7.8 4.5M-7.8 4.5L7.8-4.5" />
      <path d="M-2.2-7L0-5 2.2-7M-2.2 7L0 5 2.2 7" />
    </svg>
  );
}

export default function WinterBand({ children }) {
  return (
    <div className="relative isolate overflow-hidden [&>*:not(.winter-deco)]:relative [&>*:not(.winter-deco)]:z-[1] bg-[linear-gradient(100deg,#d9f5ec_0%,#dcecfb_45%,#e8defa_100%)]">
      <div aria-hidden="true" className="winter-deco pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-[8%] -top-8 h-24 w-[55%] rounded-[50%] bg-[radial-gradient(ellipse,rgba(255,255,255,.75),rgba(255,255,255,0)_70%)]" />
        <div className="absolute right-[4%] -bottom-8 h-24 w-[45%] rounded-[50%] bg-[radial-gradient(ellipse,rgba(255,255,255,.7),rgba(255,255,255,0)_70%)]" />
        {FLAKES.map(([left, pos, size, color, show], i) => (
          <span
            key={i}
            className={`absolute ${show}`}
            style={{ left, ...pos, marginLeft: -size / 2, opacity: 0.9 }}
          >
            <Flake size={size} color={color} />
          </span>
        ))}
      </div>
      {children}
    </div>
  );
}
