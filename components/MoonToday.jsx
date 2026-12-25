'use client';

import { useEffect, useState } from 'react';
import { moonState, phaseKey } from '@/lib/moon';

// 記事冒頭に置く「今日の月」カード。閲覧した日の月の形・名前と、次の新月／満月／スーパームーンを表示する。
// 月の位置は lib/moon.js で天文計算（外部APIなし）。

const T = {
  ja: {
    title: '今日の月',
    names: {
      new: '新月', waxCres: '三日月のころ', firstQ: '上弦の月', waxGib: '満ちていく月', full: '満月',
      izayoi: '十六夜（いざよい）', waneGib: '欠けていく月', lastQ: '下弦の月', waneCres: '有明の月',
    },
    tips: {
      new: '新しい始まりの日とされます。石をリセットして、願いごとを書き出すのにも向いています。',
      waxCres: '満ちていく時期です。月光浴をはじめるのに向いているとされます。',
      firstQ: '満ちていく時期です。月光浴をはじめるのに向いているとされます。',
      waxGib: '満ちていく時期です。満月に向けて、石を窓辺に置いてみましょう。',
      full: '月光浴にいちばん向くとされる夜です。石を窓辺やベランダに置いてみましょう。',
      izayoi: '満月の翌日です。月光浴の石は、そのまま夜の窓辺に置いて大丈夫です。',
      waneGib: '欠けていく時期です。手放す・整える日にあてるとされます。',
      lastQ: '欠けていく時期です。手放す・整える日にあてるとされます。',
      waneCres: '欠けていく時期です。手放す・整える日にあてるとされます。',
    },
    superNow: '今日はスーパームーンです',
    nextNew: '次の新月', nextFull: '次の満月', nextSuper: '次のスーパームーン',
    today: '今日',
    date: (d) => `${d.getMonth() + 1}月${d.getDate()}日（${'日月火水木金土'[d.getDay()]}）`,
    todayLabel: (d) => `${d.getMonth() + 1}月${d.getDate()}日`,
  },
  en: {
    title: "Today's moon",
    names: {
      new: 'New Moon', waxCres: 'Waxing crescent', firstQ: 'First quarter', waxGib: 'Waxing gibbous', full: 'Full Moon',
      izayoi: 'Waning gibbous (day after full)', waneGib: 'Waning gibbous', lastQ: 'Last quarter', waneCres: 'Waning crescent',
    },
    tips: {
      new: 'Often seen as a day for fresh starts. A good time to reset your stones and write down a wish.',
      waxCres: 'The moon is growing. A good time to begin moon bathing.',
      firstQ: 'The moon is growing. A good time to begin moon bathing.',
      waxGib: 'The moon is growing. Try setting your stones on a windowsill ahead of the full moon.',
      full: 'Said to be the best night for moon bathing. Set your stones on a windowsill or balcony.',
      izayoi: 'The day after the full moon. Stones left on the windowsill overnight are fine as they are.',
      waneGib: 'The moon is waning. Often used for letting go and tidying up.',
      lastQ: 'The moon is waning. Often used for letting go and tidying up.',
      waneCres: 'The moon is waning. Often used for letting go and tidying up.',
    },
    superNow: 'Tonight is a supermoon',
    nextNew: 'Next new moon', nextFull: 'Next full moon', nextSuper: 'Next supermoon',
    today: 'Today',
    date: (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' }),
    todayLabel: (d) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
  },
  'zh-tw': {
    title: '今日的月亮',
    names: {
      new: '新月', waxCres: '眉月', firstQ: '上弦月', waxGib: '盈凸月', full: '滿月',
      izayoi: '十六夜（滿月隔天）', waneGib: '虧凸月', lastQ: '下弦月', waneCres: '殘月',
    },
    tips: {
      new: '據說是新的開始之日。很適合重置能量石，並寫下心願。',
      waxCres: '月亮正在漸盈。很適合開始月光浴。',
      firstQ: '月亮正在漸盈。很適合開始月光浴。',
      waxGib: '月亮正在漸盈。滿月之前，可以先把石頭放在窗邊。',
      full: '據說是最適合月光浴的夜晚。把石頭放在窗邊或陽台吧。',
      izayoi: '滿月的隔天。月光浴中的石頭，可以繼續放在夜晚的窗邊。',
      waneGib: '月亮正在漸虧。常被當作放下與整理的日子。',
      lastQ: '月亮正在漸虧。常被當作放下與整理的日子。',
      waneCres: '月亮正在漸虧。常被當作放下與整理的日子。',
    },
    superNow: '今天是超級月亮',
    nextNew: '下一次新月', nextFull: '下一次滿月', nextSuper: '下一次超級月亮',
    today: '今天',
    date: (d) => `${d.getMonth() + 1}月${d.getDate()}日（${'日一二三四五六'[d.getDay()]}）`,
    todayLabel: (d) => `${d.getMonth() + 1}月${d.getDate()}日`,
  },
};

function MoonSvg({ frac, waxing, label }) {
  const r = 40;
  const rx = Math.abs(1 - 2 * frac) * r;
  // 右側から満ちる(waxing)形を作り、欠けていく時は左右反転
  const sweep = frac > 0.5 ? 1 : 0;
  const lit = frac < 0.015 ? '' : `M44 4 A40 40 0 0 1 44 84 A${rx.toFixed(2)} 40 0 0 ${sweep} 44 4 Z`;
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" role="img" aria-label={label} className="shrink-0">
      <circle cx="44" cy="44" r={r} fill="#6B5BA8" opacity="0.9" />
      {lit && <path d={lit} fill="#FFE08A" transform={waxing ? undefined : 'translate(88 0) scale(-1 1)'} />}
      <circle cx="44" cy="44" r={r} fill="none" stroke="#E9B949" strokeWidth="2" />
    </svg>
  );
}

export default function MoonToday({ locale = 'ja' }) {
  const t = T[locale] || T.ja;
  const [now, setNow] = useState(null);
  useEffect(() => setNow(Date.now()), []);

  const box = {
    background: '#F6F0FF', border: '2px solid #A98BF0', borderRadius: 16, padding: '16px 18px', minHeight: 200,
  };
  if (now === null) return <section aria-hidden="true" className="my-6" style={box} />;

  const s = moonState(now);
  const key = phaseKey(s);
  const d = new Date(now);
  const tile = (bg, c1, c2, label, ev) => (
    <div style={{ background: bg, borderRadius: 10, padding: '10px 12px' }}>
      <p style={{ margin: 0, fontSize: 12, color: c1 }}>{label}</p>
      <p style={{ margin: '2px 0 0', fontSize: 15, fontWeight: 600, color: c2 }}>{ev ? t.date(new Date(ev.t)) : '—'}</p>
    </div>
  );

  return (
    <section className="my-6" aria-label={t.title}>
      <div style={box}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <MoonSvg frac={s.frac} waxing={s.waxing} label={t.names[key]} />
          <div style={{ flex: 1, minWidth: 220 }}>
            <p style={{ margin: 0, fontSize: 12, color: '#5B3FB0', fontWeight: 600 }}>
              {t.title}（{t.todayLabel(d)}）
            </p>
            <p style={{ margin: '2px 0 6px', fontSize: 22, fontWeight: 700, color: '#3C2A78' }}>
              {t.names[key]}
              {s.superNow && (
                <span style={{ marginLeft: 8, fontSize: 12, background: '#FFD9E6', color: '#6B1238', borderRadius: 999, padding: '2px 10px', fontWeight: 600, verticalAlign: 'middle' }}>
                  {t.superNow}
                </span>
              )}
            </p>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: '#4A3A85' }}>{t.tips[key]}</p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8, marginTop: 12 }}>
          {tile('#EFE6FF', '#5B3FB0', '#3C2A78', t.nextNew, s.nextNew)}
          {tile('#FFF1C9', '#7A5200', '#5C3D00', t.nextFull, s.nextFull)}
          {s.nextSuper && tile('#FFD9E6', '#8A1F4B', '#6B1238', t.nextSuper, s.nextSuper)}
        </div>
      </div>
    </section>
  );
}
