'use client';

import { useState } from 'react';
import Link from 'next/link';
import SunMascot from '@/components/SunMascot';
import { honmeiseiNumber, favorableDirections } from '@/lib/kyusei';
import { getStarZh, DIRECTION_LABEL_ZH } from '@/lib/kyusei.zh-tw';
import { STAR_THEME } from '@/lib/kyuseiTheme';

// 吉方位是以固定年份計算的。每年維護此工具時請更新這個數值。
const THIS_YEAR = 2026; // 生まれ年の選択肢の上限
const DIRECTION_YEAR = 2027; // 吉方位を出す対象年

const YEAR_OPTIONS = Array.from({ length: THIS_YEAR - 1920 + 1 }, (_, i) => THIS_YEAR - i);
const MONTH_OPTIONS = Array.from({ length: 12 }, (_, i) => i + 1);

function daysInMonth(year, month) {
  if (!year || !month) return 31;
  return new Date(year, month, 0).getDate();
}

// zhSlugs: 已有繁體中文版的文章 slug。沒有的話改連到英文版,避免 404。
export default function KyuseiClientZh({ zhSlugs = [] }) {
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const maxDay = daysInMonth(Number(year) || THIS_YEAR, Number(month) || 1);
  const dayOptions = Array.from({ length: maxDay }, (_, i) => i + 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!year || !month || !day) {
      setError('請選擇年、月、日 ☀️');
      return;
    }
    const y = Number(year);
    const m = Number(month);
    const d = Number(day);
    if (d > daysInMonth(y, m)) {
      setError('這個日期似乎不存在,請再確認一次 💦');
      return;
    }
    setError('');
    const number = honmeiseiNumber(y, m, d);
    const star = getStarZh(number);
    const dirs = favorableDirections(number, DIRECTION_YEAR);
    setResult({ number, star, dirs });
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <section className="max-w-2xl mx-auto px-4">
      {!result ? (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-amber-200 bg-white p-5 md:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
        >
          <div className="grid grid-cols-3 gap-3">
            <label className="block">
              <span className="block text-xs font-bold text-ink-700 mb-1">年</span>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full rounded-lg border border-amber-200 px-2 py-2 text-sm bg-white"
              >
                <option value="">請選擇</option>
                {YEAR_OPTIONS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="block text-xs font-bold text-ink-700 mb-1">月</span>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full rounded-lg border border-amber-200 px-2 py-2 text-sm bg-white"
              >
                <option value="">請選擇</option>
                {MONTH_OPTIONS.map((m) => (
                  <option key={m} value={m}>
                    {m}月
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="block text-xs font-bold text-ink-700 mb-1">日</span>
              <select
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className="w-full rounded-lg border border-amber-200 px-2 py-2 text-sm bg-white"
              >
                <option value="">請選擇</option>
                {dayOptions.map((d) => (
                  <option key={d} value={d}>
                    {d}日
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="mt-3 text-[11px] text-ink-500 leading-relaxed">
            ※ 年份的分界依據立春(傳統上的春天起點,約在2月4日),此處簡化為2月4日。實際的立春日會依年份在2月3日到5日之間變動,請把結果當作接近的參考。
          </p>

          {error && (
            <p className="mt-3 text-sm font-bold text-rose-600">{error}</p>
          )}

          <button
            type="submit"
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 text-white font-display font-extrabold text-base md:text-lg shadow-[0_6px_24px_rgba(245,158,11,0.45)] hover:shadow-[0_8px_32px_rgba(245,158,11,0.65)] hover:scale-[1.01] active:scale-100 transition-all"
          >
            <span aria-hidden="true">☀️</span>
            查詢我的本命星
          </button>
        </form>
      ) : (
        <ResultCard result={result} onReset={handleReset} zhSlugs={zhSlugs} />
      )}
    </section>
  );
}

function ResultCard({ result, onReset, zhSlugs }) {
  const { star, dirs } = result;
  const theme = STAR_THEME[star.number];
  const compatible = star.compatibleNumbers.map((n) => getStarZh(n));
  const has = new Set(zhSlugs);
  const blogHref = (slug) => (has.has(slug) ? `/zh-tw/blog/${slug}/` : `/en/blog/${slug}/`);

  return (
    <div>
      <div
        id="kyusei-result-card"
        className={`rounded-3xl border-2 ${theme.ring} bg-gradient-to-br ${theme.grad} px-6 py-8 md:px-10 md:py-10 shadow-[0_8px_30px_rgba(0,0,0,0.08)]`}
      >
        <div className="flex items-center justify-center gap-3">
          <SunMascot size={56} alt="太陽醬" />
          <p className="text-amber-700 text-[11px] md:text-xs font-bold tracking-widest">
            你的本命星
          </p>
        </div>

        <div className="mt-4 text-center">
          <span className={`inline-block w-3 h-3 rounded-full ${theme.dot} mr-2 align-middle`} aria-hidden="true" />
          <h2 className="inline font-display text-2xl md:text-3xl font-extrabold text-ink-900">
            {star.name}
          </h2>
          <p className="mt-1 text-xs text-ink-500">{star.reading}</p>
        </div>

        <p className="mt-6 text-sm md:text-base text-ink-800 leading-relaxed">
          {star.personality}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-white/70 border border-white/80 px-4 py-3">
            <p className="text-[11px] font-bold text-ink-500 tracking-widest">幸運色</p>
            <p className="mt-1 font-bold text-ink-900">{star.colorLabel}</p>
          </div>
          <div className="rounded-xl bg-white/70 border border-white/80 px-4 py-3">
            <p className="text-[11px] font-bold text-ink-500 tracking-widest">五行屬性</p>
            <p className="mt-1 font-bold text-ink-900">{star.element}</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-white/70 border border-white/80 px-4 py-3">
          <p className="text-[11px] font-bold text-ink-500 tracking-widest">相性良好的本命星</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {compatible.map((c) => (
              <a
                key={c.number}
                href={`#star-${c.number}`}
                className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-amber-200 text-amber-800 hover:bg-amber-50"
              >
                {c.name}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-white/70 border border-white/80 px-4 py-3">
          <p className="text-[11px] font-bold text-ink-500 tracking-widest">幸運水晶</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {star.stones.map((s) => (
              <Link prefetch={false}
                key={s.slug}
                href={blogHref(s.slug)}
                className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500 text-white hover:bg-amber-600"
              >
                💎 {s.title}
              </Link>
            ))}
          </div>
        </div>

        {dirs.length > 0 && (
          <div className="mt-4 rounded-xl bg-white/70 border border-white/80 px-4 py-3">
            <p className="text-[11px] font-bold text-ink-500 tracking-widest">
              {DIRECTION_YEAR}年的吉方位
            </p>
            <p className="mt-2 font-bold text-ink-900">
              {dirs.map((d) => DIRECTION_LABEL_ZH[d.key]).join('、')}
            </p>
            <p className="mt-1 text-[11px] text-ink-500 leading-relaxed">
              這是排除五黃殺、暗劍殺、歲破、本命殺與本命的殺之後,今年對你有利的方位。
            </p>
            <Link prefetch={false}
              href={blogHref('fengshui-direction-stones')}
              className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline"
            >
              查看各方位的推薦水晶
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}

        <p className="mt-6 text-center text-[11px] text-ink-400">
          ☀️ Lucky Sun Shine - 九星氣學本命星查詢
        </p>
      </div>

      <p className="mt-4 text-[11px] text-ink-500 text-center leading-relaxed">
        這份解讀僅作為文化與娛樂用途。關於事業、健康或財務上的重要決定,請以你自己的判斷為準。
      </p>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={onReset}
          className="text-xs md:text-sm text-amber-700 hover:text-amber-900 underline"
        >
          再查詢另一個生日
        </button>
      </div>
    </div>
  );
}
