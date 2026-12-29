import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import SunMascot from '@/components/SunMascot';
import SunOrnament from '@/components/icons/SunOrnament';
import { site } from '@/lib/site';
import { getAllPosts } from '@/lib/posts';
import { honmeiseiNumber } from '@/lib/kyusei';
import { STARS_ZH, getStarZh } from '@/lib/kyusei.zh-tw';
import KyuseiClientZh from './KyuseiClientZh';

const LOCALE = 'zh-tw';

export const metadata = {
  title: '九星氣學本命星查詢｜性格、幸運水晶與2027年吉方位',
  description:
    '只要輸入生日，就能查出九星氣學的本命星——性格、幸運色、相性良好的本命星、幸運水晶，以及2027年的吉方位。附有1940年到2026年出生者的本命星速查表。',
  alternates: {
    canonical: '/zh-tw/kyusei/',
    languages: {
      ja: '/kyusei/',
      en: '/en/kyusei/',
      'zh-Hant': '/zh-tw/kyusei/',
      'x-default': '/kyusei/',
    },
  },
  openGraph: {
    title: '九星氣學本命星查詢｜Lucky Sun Shine',
    description:
      '輸入生日就能查出你的九星氣學本命星——性格、幸運水晶與2027年的吉方位。',
    url: `${site.url}/zh-tw/kyusei/`,
    images: [
      {
        url: `${site.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: '九星氣學本命星查詢 | Lucky Sun Shine',
        type: 'image/jpeg',
      },
    ],
  },
};

const EARLY_TABLE_START_YEAR = 1940;
const EARLY_TABLE_END_YEAR = 2026;

function buildYearTable() {
  const rows = [];
  for (let y = EARLY_TABLE_END_YEAR; y >= EARLY_TABLE_START_YEAR; y--) {
    // 速查表顯示的是「該年出生」的一般結果,因此使用年中(6月1日)的日期,
    // 避開上方精確日期計算所用的立春分界。
    const number = honmeiseiNumber(y, 6, 1);
    rows.push({ year: y, star: getStarZh(number) });
  }
  return rows;
}

function chunk(array, size) {
  const out = [];
  for (let i = 0; i < array.length; i += size) out.push(array.slice(i, i + size));
  return out;
}

export default function KyuseiPageZh() {
  const yearRows = buildYearTable();
  const columns = chunk(yearRows, Math.ceil(yearRows.length / 3));
  const starList = Object.values(STARS_ZH);

  // 已有繁體中文版的文章才連到 /zh-tw/blog/,否則改連英文版,避免 404。
  const zhSlugs = getAllPosts(LOCALE).map((p) => p.slug);
  const zhSet = new Set(zhSlugs);
  const blogHref = (slug) => (zhSet.has(slug) ? `/zh-tw/blog/${slug}/` : `/en/blog/${slug}/`);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: starList.map((s) => ({
      '@type': 'Question',
      name: `${s.name}（${s.reading}）的性格是什麼樣的？`,
      acceptedAnswer: { '@type': 'Answer', text: s.personality },
    })),
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Breadcrumbs items={[{ name: '九星氣學本命星查詢' }]} className="mb-6" locale={LOCALE} />

      <header className="text-center max-w-2xl mx-auto">
        <div className="flex justify-center">
          <SunMascot size={96} priority alt="太陽醬" />
        </div>
        <p className="mt-3 text-amber-700 text-xs font-bold tracking-widest">九星氣學</p>
        <h1 className="mt-2 font-display text-3xl md:text-4xl font-extrabold text-ink-900">
          九星氣學本命星查詢
        </h1>
        <p className="mt-4 text-sm md:text-base text-ink-700 leading-relaxed">
          只要輸入生日，我就會從日本傳統的占星術<strong>九星氣學</strong>，幫你找出你的「本命星」☀️
          你會知道自己的性格、幸運色，甚至是今年的吉方位——一起來看看吧！
        </p>
      </header>

      <div className="mt-10">
        <KyuseiClientZh zhSlugs={zhSlugs} />
      </div>

      <p className="mt-10 max-w-2xl mx-auto text-center text-[11px] text-ink-500 leading-relaxed">
        這份解讀僅作為文化與娛樂用途。關於事業、健康或財務上的重要決定，請以你自己的判斷為準。
      </p>

      {/* 9種本命星 */}
      <section className="mt-16 max-w-3xl mx-auto">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink-900 flex items-center justify-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>9種本命星</span>
          </h2>
          <p className="mt-3 text-sm text-ink-500">
            這裡簡單介紹每顆本命星的性格、幸運色與幸運水晶 ☀️
          </p>
        </div>

        <div className="space-y-6">
          {starList.map((s) => (
            <div
              key={s.number}
              id={`star-${s.number}`}
              className="rounded-2xl border border-amber-200 bg-white p-5 md:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
            >
              <h3 className="font-display text-xl md:text-2xl font-extrabold text-ink-900">
                {s.name}
                <span className="ml-2 text-xs font-normal text-ink-500">{s.reading}</span>
              </h3>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-bold">
                  幸運色：{s.colorLabel}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-bold">
                  五行：{s.element}
                </span>
              </div>
              <p className="mt-3 text-sm text-ink-700 leading-relaxed">{s.personality}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.stones.map((stone) => (
                  <Link
                    key={stone.slug}
                    href={blogHref(stone.slug)}
                    className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 hover:bg-amber-200"
                  >
                    💎 {stone.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEO 速查表 */}
      <section className="mt-16">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink-900 flex items-center justify-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>本命星速查表（{EARLY_TABLE_START_YEAR}–{EARLY_TABLE_END_YEAR}年）</span>
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm text-ink-500 leading-relaxed">
            依出生年份一眼就能找到你的本命星 ☀️ 如果你是1月出生，或是2月1日到3日出生，
            因為立春的分界，你的本命星常常是依據<em>前一年</em>來計算——想知道精確的結果，請使用上方的查詢工具。
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {columns.map((col, i) => (
            <table key={i} className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-amber-200 text-left">
                  <th className="py-1.5 pr-2 font-bold text-ink-700">出生年份</th>
                  <th className="py-1.5 font-bold text-ink-700">本命星</th>
                </tr>
              </thead>
              <tbody>
                {col.map((row) => (
                  <tr key={row.year} className="border-b border-amber-100">
                    <td className="py-1.5 pr-2 text-ink-700 whitespace-nowrap">{row.year}年</td>
                    <td className="py-1.5 text-ink-900 font-medium whitespace-nowrap">
                      <a href={`#star-${row.star.number}`} className="hover:text-amber-700 hover:underline">
                        {row.star.name}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </section>
    </div>
  );
}
