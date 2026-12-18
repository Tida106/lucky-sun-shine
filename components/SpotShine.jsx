// 「まず行きたいパワースポット」セクションの後光＋キラキラ（装飾のみ）。
// 後光は端が完全に透明になる放射グラデーションなので、背景色との継ぎ目が出ない。
// キラキラは文字・カードに重ならない位置（見出しの左右／画面の左右端）だけに置く。
const STAR = 'polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%)';

// [left, top, size, color, 表示条件]
const STARS = [
  ['calc(50% - 300px)', '34px', 31, '#ffb400', 'hidden md:block'],
  ['calc(50% - 340px)', '84px', 17, '#ff9f1c', 'hidden md:block'],
  ['calc(50% + 280px)', '28px', 34, '#ffc933', 'hidden md:block'],
  ['calc(50% + 330px)', '80px', 18, '#ff9f1c', 'hidden md:block'],
  ['1.6%', '170px', 29, '#ffb400', 'hidden xl:block'],
  ['3.2%', '330px', 17, '#ff8c1a', 'hidden xl:block'],
  ['1.8%', '520px', 26, '#ffc933', 'hidden xl:block'],
  ['97%', '200px', 29, '#ffb400', 'hidden xl:block'],
  ['96%', '360px', 17, '#ff9f1c', 'hidden xl:block'],
  ['97.4%', '540px', 26, '#ffc933', 'hidden xl:block'],
];

export default function SpotShine() {
  return (
    <div aria-hidden="true" className="spot-shine pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-[10px] h-[340px] w-[1000px] max-w-[160%] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,251,224,.95) 0%, rgba(255,240,179,.7) 35%, rgba(255,223,160,0) 70%)',
        }}
      />
      {STARS.map(([left, top, size, color, show], i) => (
        <span
          key={i}
          className={`glitter-star ${show}`}
          style={{
            left,
            top,
            width: size,
            height: size,
            marginLeft: -size / 2,
            background: color,
            animationDelay: `${(i * 0.37).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  );
}
