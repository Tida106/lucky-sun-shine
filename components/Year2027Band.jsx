'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { moonState } from '@/lib/moon';

// トップページの「2027年への入口」帯。新年までのカウントダウンと、2027年に向けた4つの入口。
const P = { ja: '', en: '/en', 'zh-tw': '/zh-tw', th: '/th' };

const T = {
  ja: {
    before: '2027年がもうすぐ来るよ。いい年にしようよ！',
    after: '2027年がはじまったよ。いい年にしようよ！',
    cd: (d) => (d > 0 ? `新年まで あと${d}日` : '今日から新年！'),
    tiles: [
      ['🧭', '2027年の吉方位', '本命星別の方位と、吉方位の数ランキング'],
      ['⭐', '星座ランキング', '2027年の12星座の運勢をチェック'],
      ['🐑', '干支ランキング', '未年に向けて、干支別の運勢をチェック'],
      ['🌕', '次のスーパームーン', (d) => `${d}｜パワーストーンの浄化に良い日を月の満ち欠けでチェック`],
    ],
    fmt: (d) => `${d.getMonth() + 1}月${d.getDate()}日`,
  },
  en: {
    before: "2027 is almost here. Let's make it a great year!",
    after: "2027 has begun. Let's make it a great year!",
    cd: (d) => (d > 0 ? `${d} days until the New Year` : 'The New Year starts today!'),
    tiles: [
      ['🧭', '2027 Lucky Directions', 'Directions for each star, plus a ranking'],
      ['⭐', 'Star Sign Ranking', 'Check the 2027 fortunes of the 12 signs'],
      ['🐑', 'Zodiac Ranking', 'Check the Year of the Sheep by zodiac'],
      ['🌕', 'Next Supermoon', (d) => `${d} | Check the best days to cleanse crystals by the moon phase`],
    ],
    fmt: (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  },
  'zh-tw': {
    before: '2027年就要到了，一起把它變成好年吧！',
    after: '2027年開始了，一起把它變成好年吧！',
    cd: (d) => (d > 0 ? `距離新年還有${d}天` : '今天開始就是新年！'),
    tiles: [
      ['🧭', '2027年的吉方位', '各本命星的方位與吉方位數量排行'],
      ['⭐', '星座排行', '看看2027年12星座的運勢'],
      ['🐑', '生肖排行', '迎接羊年，看看各生肖運勢'],
      ['🌕', '下一次超級月亮', (d) => `${d}｜用月相查看適合淨化能量石的日子`],
    ],
    fmt: (d) => `${d.getMonth() + 1}月${d.getDate()}日`,
  },
  th: {
    before: 'ปี 2027 ใกล้มาถึงแล้ว มาทำให้เป็นปีที่ดีกันเถอะ!',
    after: 'ปี 2027 เริ่มต้นแล้ว มาทำให้เป็นปีที่ดีกันเถอะ!',
    cd: (d) => (d > 0 ? `อีก ${d} วันถึงปีใหม่` : 'วันนี้คือปีใหม่!'),
    tiles: [
      ['🧭', 'ทิศมงคลปี 2027', 'ทิศของแต่ละดาว พร้อมอันดับ'],
      ['⭐', 'อันดับดวงราศี', 'ดูดวง 12 ราศีปี 2027'],
      ['🐑', 'อันดับดวงนักษัตร', 'ดูดวงตามนักษัตรในปีแพะ'],
      ['🌕', 'ซูเปอร์มูนครั้งถัดไป', (d) => `${d} | ดูวันที่เหมาะล้างพลังหินด้วยดวงจันทร์ (EN)`],
    ],
    fmt: (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  },
};

const STYLE = [
  'border-amber-400 bg-white hover:border-amber-500',
  'border-pink-400 bg-white hover:border-pink-500',
  'border-sky-400 bg-white hover:border-sky-500',
  'border-violet-400 bg-white hover:border-violet-500',
];

// 初日の出の放射光＋金の星（装飾のみ。文字・タイルに重ならない左右の端だけに置く）
const STAR = 'polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%)';
const STARS = [
  ['2.5%', '14%', 24, 'block'],
  ['5.5%', '64%', 14, 'hidden md:block'],
  ['96%', '14%', 26, 'block'],
  ['93%', '62%', 14, 'hidden md:block'],
  ['13%', '9%', 12, 'hidden md:block'],
  ['87%', '9%', 12, 'hidden md:block'],
  ['22%', '95%', 12, 'hidden md:block'],
  ['76%', '94%', 12, 'hidden md:block'],
];
const BG =
  'repeating-conic-gradient(from 0deg at 50% 0%, rgba(255,255,255,.55) 0deg 6deg, rgba(255,255,255,0) 6deg 14deg), linear-gradient(180deg,#d9f3ff 0%,#e4fbf0 55%,#fff6d6 100%)';

export default function Year2027Band({ locale = 'ja' }) {
  const t = T[locale] || T.ja;
  const p = P[locale] ?? '';
  const [now, setNow] = useState(null);
  useEffect(() => setNow(Date.now()), []);

  const JST = 9 * 3600000;
  const started = now !== null && now + JST >= Date.UTC(2027, 0, 1);
  const days = now === null ? null : Math.max(0, Math.ceil((Date.UTC(2027, 0, 1) - (now + JST)) / 86400000));
  let moonDate = '';
  if (now !== null) {
    const s = moonState(now).nextSuper;
    if (s) moonDate = t.fmt(new Date(s.t + JST + new Date().getTimezoneOffset() * 60000));
  }
  const moonBase = locale === 'th' ? '/en' : p;
  const hrefs = [
    `${p}/blog/kyusei-2027-direction/`,
    `${p}/blog/zodiac-ranking-2027/`,
    `${p}/blog/eto-ranking-2027/`,
    `${moonBase}/blog/moon-purification-guide/`,
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 pb-8 md:pb-12">
      <div className="relative isolate overflow-hidden rounded-3xl border-2 border-sky-200 px-4 py-6 md:px-8 md:py-8 shadow-md" style={{ background: BG }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {STARS.map(([left, top, size, show], i) => (
            <span
              key={i}
              className={`glitter-glow ${show}`}
              style={{ left, top, width: size, height: size, marginLeft: -size / 2, filter: 'drop-shadow(0 0 3px rgba(255,150,0,.85))', animationDelay: `${(i * 0.4).toFixed(1)}s` }}
            >
              <span style={{ display: 'block', width: '100%', height: '100%', background: '#ffd23f', clipPath: STAR }} />
            </span>
          ))}
        </div>
        <div className="relative z-[1] text-center mb-5">
          <h2 className="font-display text-xl md:text-2xl font-extrabold text-ink-900 [text-wrap:balance]">
            🎍 {started ? t.after : t.before}
          </h2>
          <p className="mt-2 inline-block rounded-full bg-white/85 border border-sky-300 px-4 py-1 text-sm font-bold text-sky-800 min-h-[28px]">
            {days === null ? '\u00a0' : t.cd(days)}
          </p>
        </div>
        <div className="relative z-[1] grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {t.tiles.map(([icon, title, desc], i) => (
            <Link
              prefetch={false}
              key={i}
              href={hrefs[i]}
              className={`group flex flex-col rounded-2xl border-2 p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all ${STYLE[i]}`}
            >
              {icon === '🌕' ? (
                <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" className="block">
                  <circle cx="18" cy="18" r="15" fill="#FFE08A" stroke="#E9B949" strokeWidth="2" />
                  <circle cx="13" cy="12" r="6" fill="#FFF1B8" opacity="0.7" />
                </svg>
              ) : (
                <span className="text-3xl leading-9" aria-hidden="true">{icon}</span>
              )}
              <span className="mt-1 font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug">{title}</span>
              <span className="mt-1 text-xs md:text-sm text-ink-700 leading-relaxed">
                {typeof desc === 'function' ? desc(moonDate || '…') : desc}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
