'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainCategories as categories, getCategoryTitle } from '@/lib/categories';
import CategoryIcon from './CategoryIcon';
import Logo from './Logo';
import SunMascot from './SunMascot';
import { SearchIcon, YoutubeIcon, InstagramIcon } from './icons/NavIcons';

const INSTAGRAM_URL = 'https://www.instagram.com/lucky.sun.shine/';

// 現在のパスからロケールを判定する。
function localeFromPathname(pathname) {
  if (pathname.startsWith('/zh-tw')) return 'zh-tw';
  if (pathname === '/th' || pathname.startsWith('/th/')) return 'th';
  if (pathname.startsWith('/en')) return 'en';
  return 'ja';
}

// 言語切り替えボタンの行き先。「今見ているページの別言語版」へ移動する
// (/blog/xxx/ ⇔ /en/blog/xxx/ ⇔ /zh-tw/blog/xxx/、固定ページも同様)。
// 各言語版は存在するページが限られるため、別言語版が実在しないとき
// (タグ・カテゴリ・検索など)だけ、必ず実在するその言語のトップページに
// フォールバックする。存在確認は、記事は翻訳記事の一覧、固定ページは
// ビルド時に作った実在ページ一覧(lib/routes.js)で行う。これを怠ると、
// 切り替えボタンが存在しないページを指して404になる。
function langHref(pathname, currentLocale, targetLocale, slugSets, staticRoutes, localizedCategories) {
  // 静的書き出しの404ページでは usePathname() が実URLではなく内部プレース
  // ホルダー "/_not-found" を返すため、そのまま使うと存在しないパスへの
  // リンクになってしまう。その場合は常にトップへのリンクとして扱う。
  if (pathname.startsWith('/_not-found')) {
    return targetLocale === 'ja' ? '/' : `/${targetLocale}/`;
  }
  if (currentLocale === targetLocale) return pathname;

  // 現在のパスから、言語プレフィックスを除いた「中立なパス」を取り出す
  // (例: /en/blog/xxx/ → /blog/xxx/、/zh-tw/omikuji/ → /omikuji/)。
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const neutral =
    currentLocale === 'ja' ? withSlash : withSlash.slice(`/${currentLocale}`.length) || '/';

  const prefix = targetLocale === 'ja' ? '' : `/${targetLocale}`;
  const home = `${prefix}/`;
  const target = `${prefix}${neutral}`;

  // 記事: 別言語版が実在する場合のみそのページへ。
  // ja は常に存在する(他言語版は必ず元のja記事を持つ)。
  const blogMatch = neutral.match(/^\/blog\/([a-z0-9-]+)\/$/i);
  if (blogMatch) {
    const slug = blogMatch[1];
    const targetSlugSet = targetLocale === 'ja' ? null : slugSets[targetLocale];
    return targetLocale === 'ja' || targetSlugSet?.has(slug) ? target : home;
  }

  // カテゴリ一覧: 日本語版は全カテゴリ実在。英語・繁體中文版は、その言語の翻訳記事が
  // 1件以上あるカテゴリだけ実在する(ページ生成と同じ一覧で判定)。
  const catMatch = neutral.match(/^\/category\/([a-z0-9-]+)\/$/i);
  if (catMatch) {
    const exists = targetLocale === 'ja' || localizedCategories[targetLocale]?.includes(catMatch[1]);
    return exists ? target : home;
  }

  // 固定ページ(プライバシー・おみくじ・九星気学・記事一覧など): ビルド時に
  // 作った実在ページ一覧(staticRoutes)に別言語版があるときだけそのページへ。
  if (staticRoutes.includes(target)) return target;

  // 別言語版が無い(カテゴリ・タグ・検索など)場合のみ、その言語のホームへ。
  return home;
}

export default function Header({
  enSlugs = [],
  zhTwSlugs = [],
  thSlugs = [],
  staticRoutes = [],
  localizedCategories = { en: [], 'zh-tw': [], th: [] },
}) {
  const pathname = usePathname() || '';
  const locale = localeFromPathname(pathname);
  const isEn = locale === 'en';
  const isZhTw = locale === 'zh-tw';
  const isTh = locale === 'th';
  const slugSets = { en: new Set(enSlugs), 'zh-tw': new Set(zhTwSlugs), th: new Set(thSlugs) };

  // 各言語のテキストとURLの切り替え辞書
  // /en/search/ はまだ存在しないため、英語ロケールでも日本語版へのリンクのままにする
  // (新たな404を防ぐ)。YouTube紹介・マスコット紹介は言語別のURLを作り、そのページが
  // 実在しない言語ではメニューごと非表示にする(下の showYoutube / showMascot)。
  // /en/omikuji/ /en/kyusei/ /zh-tw/omikuji/ /zh-tw/about-mascot/ は実在する。
  const t0 = {
    home: isZhTw ? '/zh-tw/' : isEn ? '/en/' : '/',
    search: '/search/',
    youtubeLink: `${isZhTw ? '/zh-tw' : isEn ? '/en' : ''}/recommend-youtube/`,
    youtubeText: isZhTw ? '推薦 YouTube 頻道' : isEn ? 'Recommended YouTube' : 'おすすめYouTubeチャンネル',
    mascotLink: `${isZhTw ? '/zh-tw' : isEn ? '/en' : ''}/about-mascot/`,
    mascotText: isZhTw ? '☀️太陽醬是誰？' : isEn ? 'Who is Sun-chan?' : '☀️太陽ちゃんって？',
    mascotTitle: isZhTw
      ? 'Lucky Sun Shine 官方吉祥物「太陽醬」介紹'
      : isEn
        ? 'About our mascot Sun-chan'
        : 'Lucky Sun Shine の公式マスコット 太陽ちゃんを紹介',
    omikujiLink: isZhTw ? '/zh-tw/omikuji/' : isEn ? '/en/omikuji/' : '/omikuji/',
    omikujiText: isZhTw ? '抽籤' : isEn ? 'Fortune' : 'おみくじ',
    omikujiTitle: isZhTw ? '抽太陽醬的運勢籤' : isEn ? 'Draw a fortune slip' : '太陽ちゃんのおみくじを引く',
    // /kyusei/ /en/kyusei/ /zh-tw/kyusei/ は実在する
    kyuseiLink: isZhTw ? '/zh-tw/kyusei/' : isEn ? '/en/kyusei/' : '/kyusei/',
    kyuseiText: isZhTw ? '九星氣學' : isEn ? 'Nine Star Ki' : '九星気学',
    kyuseiTitle: isZhTw ? '輸入生日查看你的本命星' : isEn ? 'Find your main star from your birth date' : '生年月日から本命星をチェック',
    searchTitle: isZhTw ? '站內搜尋' : isEn ? 'Search' : 'サイト内検索',
    logoAria: isZhTw ? '回到 Lucky Sun Shine 首頁' : isEn ? 'To Lucky Sun Shine Top' : 'Lucky Sun Shine トップへ',
  };
  // タイ語版(パイロット): おみくじ・九星気学・YouTube/マスコット紹介のタイ語ページは
  // まだ無いため、ホーム・検索・ロゴのテキストだけを差し替える(メニュー項目は下で非表示)。
  const t = isTh
    ? {
        ...t0,
        home: '/th/',
        // /th/recommend-youtube/ と /th/about-mascot/ は存在しないため、下の showYoutube / showMascot が false になり非表示になる
        youtubeLink: '/th/recommend-youtube/',
        mascotLink: '/th/about-mascot/',
        searchTitle: 'ค้นหาในเว็บไซต์',
        logoAria: 'กลับไปหน้าแรกของ Lucky Sun Shine',
      }
    : t0;

  // カテゴリメニュー: 日本語は全カテゴリ。英語・繁體中文は、その言語のカテゴリ一覧ページが
  // 実在する(翻訳記事が1件以上ある)カテゴリだけ表示し、言語別のURLにリンクする。
  const localePrefix = isTh ? '/th' : isZhTw ? '/zh-tw' : isEn ? '/en' : '';
  const visibleCategories =
    locale === 'ja' ? categories : categories.filter((c) => (localizedCategories[locale] || []).includes(c.slug));
  const getCategoryUrl = (slug) => `${localePrefix}/category/${slug}/`;
  // YouTube紹介・マスコット紹介は、その言語版のページが実在するときだけ表示する
  // (実在ページ一覧 staticRoutes で判定。無い言語では非表示にして、日本語ページへ飛ばさない)。
  const showYoutube = staticRoutes.includes(t.youtubeLink);
  const showMascot = staticRoutes.includes(t.mascotLink);

  const LANG_OPTIONS = [
    { locale: 'ja', label: 'JP' },
    { locale: 'en', label: 'EN' },
    { locale: 'zh-tw', label: '繁中' },
    { locale: 'th', label: 'ไทย' },
  ];

  return (
    <header lang={isTh ? 'th' : undefined} className="sticky top-0 z-30 backdrop-blur bg-[#D3F5E4]/95 border-b-[3px] border-[#5CC99A]">
      <div className="max-w-6xl mx-auto px-3 md:px-4 py-3 flex items-center justify-between gap-2 md:gap-4">
        <Link prefetch={false} href={t.home} className="group inline-flex items-center shrink-0" aria-label={t.logoAria}>
          <Logo
            size={28}
            wordmarkClassName="text-sm sm:text-base md:text-lg group-hover:text-amber-700 transition-colors"
            className="transition-transform group-hover:[&_svg]:rotate-12 [&_svg]:transition-transform [&_svg]:duration-500"
          />
        </Link>
        {/* 折り返し行数は後読みのWebフォント(fonts.css)の適用前後で変わるため、
            最終的な高さを予約してヘッダー下の本文がずれない(CLS)ようにする。
            値は各言語のフォント読み込み後の実測値(ja=3行、en・zh-tw はメニュー項目が
            少ないため画面幅で1〜2行)。メニューの項目数を変えたら測り直すこと。 */}
        <nav className={`hidden md:flex items-center gap-x-5 gap-y-1 text-sm font-medium text-[#1F4A38] flex-wrap justify-end ${isTh ? 'lg:min-h-[34px]' : isZhTw ? 'lg:min-h-[68px] xl:min-h-[34px]' : isEn ? 'lg:min-h-[54px] xl:min-h-[64px]' : 'lg:min-h-[92px]'}`}>
          {visibleCategories.map((c) => (
            <Link
              key={c.slug}
              href={getCategoryUrl(c.slug)}
              prefetch={false}
              className="link-underline inline-flex items-center gap-1.5 hover:text-amber-700 transition-colors whitespace-nowrap"
            >
              <CategoryIcon slug={c.slug} className="w-4 h-4 text-amber-600" />
              {getCategoryTitle(c, locale)}
            </Link>
          ))}
          {showYoutube && (
            <Link prefetch={false}
              href={t.youtubeLink}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 transition-colors whitespace-nowrap"
            >
              <YoutubeIcon className="w-4 h-4" />
              {t.youtubeText}
            </Link>
          )}
          {showMascot && (
            <Link prefetch={false}
              href={t.mascotLink}
              className="ml-2 lg:ml-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-amber-300 text-amber-800 hover:bg-rose-100 hover:text-amber-900 hover:shadow-[0_0_14px_rgba(245,158,11,0.45)] transition-all whitespace-nowrap"
              title={t.mascotTitle}
            >
              <SunMascot size={24} className="shrink-0" alt="" />
              <span>{isEn && '☀️ '}{t.mascotText}</span>
            </Link>
          )}
          {!isTh && (<Link prefetch={false}
            href={t.omikujiLink}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 hover:bg-amber-200 hover:text-amber-900 hover:shadow-[0_0_14px_rgba(245,158,11,0.45)] transition-all whitespace-nowrap font-bold"
            title={t.omikujiTitle}
          >
            <span aria-hidden="true">🎋</span>
            <span>{t.omikujiText}</span>
          </Link>)}
          {!isTh && (
            <Link prefetch={false}
              href={t.kyuseiLink}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 border border-violet-300 text-violet-800 hover:bg-violet-200 hover:text-violet-900 transition-all whitespace-nowrap font-bold"
              title={t.kyuseiTitle}
            >
              <span aria-hidden="true">🔮</span>
              <span>{t.kyuseiText}</span>
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
          <div className="inline-flex items-center rounded-full bg-sky-100 border border-sky-300 overflow-hidden mr-0 md:mr-1 text-xs font-bold">
            {LANG_OPTIONS.map((opt) => (
              <Link prefetch={false}
                key={opt.locale}
                href={langHref(pathname, locale, opt.locale, slugSets, staticRoutes, localizedCategories)}
                className={`inline-flex items-center justify-center h-9 px-1.5 sm:px-2.5 whitespace-nowrap transition-colors ${
                  locale === opt.locale
                    ? 'bg-sky-300 text-sky-900'
                    : 'text-sky-700 hover:bg-sky-200'
                }`}
                aria-current={locale === opt.locale ? 'true' : undefined}
                title={`Switch to ${opt.label}`}
              >
                {opt.label}
              </Link>
            ))}
          </div>
          <Link prefetch={false}
            href={t.search}
            aria-label={t.searchTitle}
            className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border border-amber-200 hover:bg-amber-50 transition-colors text-[#C9A96E] hover:text-[#9C7A47]"
            title={t.searchTitle}
          >
            <SearchIcon className="w-[18px] h-[18px]" />
          </Link>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Lucky Sun Shine の Instagram を開く"
            title="Instagram"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-amber-200 hover:bg-amber-50 transition-colors text-[#C9A96E] hover:text-[#9C7A47]"
          >
            <InstagramIcon className="w-[18px] h-[18px]" />
          </a>
        </div>
      </div>
      <nav className="md:hidden border-t border-[#5CC99A]/40 bg-[#D3F5E4]/95">
        <div className="max-w-6xl mx-auto px-2 py-2 flex overflow-x-auto gap-1 text-xs">
          {visibleCategories.map((c) => (
            <Link prefetch={false}
              key={c.slug}
              href={getCategoryUrl(c.slug)}
              className="inline-flex items-center gap-1 whitespace-nowrap px-3 py-1.5 rounded-full bg-amber-50 text-amber-900 hover:bg-amber-100"
            >
              <CategoryIcon slug={c.slug} className="w-3.5 h-3.5 text-amber-600" />
              {getCategoryTitle(c, locale)}
            </Link>
          ))}
          {showYoutube && (
            <Link prefetch={false}
              href={t.youtubeLink}
              className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 hover:bg-red-100"
            >
              <YoutubeIcon className="w-3.5 h-3.5" />
              {t.youtubeText}
            </Link>
          )}
          {showMascot && (
            <Link prefetch={false}
              href={t.mascotLink}
              className="ml-2 inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-full bg-rose-50 border border-amber-300 text-amber-800 hover:bg-rose-100 hover:shadow-[0_0_10px_rgba(245,158,11,0.4)] transition-all"
              title={t.mascotTitle}
            >
              <SunMascot size={18} className="shrink-0" alt="" />
              <span>{isEn && '☀️ '}{t.mascotText}</span>
            </Link>
          )}
          {!isTh && (<Link prefetch={false}
            href={t.omikujiLink}
            className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 hover:bg-amber-200 hover:shadow-[0_0_10px_rgba(245,158,11,0.4)] transition-all font-bold"
            title={t.omikujiTitle}
          >
            <span aria-hidden="true">🎋</span>
            <span>{t.omikujiText}</span>
          </Link>)}
          {!isTh && (
            <Link prefetch={false}
              href={t.kyuseiLink}
              className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-full bg-violet-100 border border-violet-300 text-violet-800 hover:bg-violet-200 font-bold"
              title={t.kyuseiTitle}
            >
              <span aria-hidden="true">🔮</span>
              <span>{t.kyuseiText}</span>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}