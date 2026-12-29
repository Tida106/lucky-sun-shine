import ReactDOM from 'react-dom';
import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { mainCategories as categories } from '@/lib/categories';
import PostCard from '@/components/PostCard';
import { A8_LINK, A8_IMPRESSION } from '@/components/PhoneFortuneCTA';
import PinkSparkle from '@/components/PinkSparkle';
import Year2027Band from '@/components/Year2027Band';
import PopularPosts from '@/components/PopularPosts';
import CategoryIcon from '@/components/CategoryIcon';
import SunOrnament from '@/components/icons/SunOrnament';
import GlitterOverlay from '@/components/GlitterOverlay';
import SpotShine from '@/components/SpotShine';
import Sparkles from '@/components/icons/Sparkles';
import SunDivider from '@/components/SunDivider';
import ScrollReveal from '@/components/ScrollReveal';
import PositiveBanner from '@/components/PositiveBanner';
import CrystalBall from '@/components/CrystalBall';
import WinterBand from '@/components/WinterBand';
import SunMascot from '@/components/SunMascot';
import RotatingSpeechBubble from '@/components/RotatingSpeechBubble';
import SunSpeechBubble from '@/components/SunSpeechBubble';
import DailyMessage from '@/components/DailyMessage';

export const metadata = {
  title: 'Lucky Sun Shine | パワーストーン・パワースポット・開運の総合メディア',
  description:
    'パワーストーン、パワースポット、開運グッズ、運気アップ習慣の最新情報をお届け。今日から始める開運アクションを毎日更新中。',
};

// 「お悩み解決」セクション — 不安に寄り添うシリーズ4本。
const WORRY_PICKS = [
  {
    slug: 'powerstone-broken-meaning',
    emoji: '😢',
    headline: '石が割れちゃった…',
    body: '身代わりかも？意味と次の一歩を、やさしく整理します。',
  },
  {
    slug: 'bad-combination-stones',
    emoji: '⚠️',
    headline: 'NG組み合わせって本当？',
    body: '「相性が悪い」と言われる組み合わせの真実を冷静に。',
  },
  {
    slug: 'fake-stone-identification',
    emoji: '🔍',
    headline: '偽物の見分け方',
    body: '模造・処理・合成の違いと、素人でもできる判別ポイント。',
  },
  {
    slug: 'left-right-hand-powerstone',
    emoji: '🤲',
    headline: '左手？右手？',
    body: 'つける手で意味が変わる？目的別の正しい使い分けガイド。',
  },
];

// 「目的から探す」セクション — 6部作の purpose ハブ。
const PURPOSE_PICKS = [
  { slug: 'purpose-money-stones',      label: '金運',   emoji: '💰', tone: 'from-amber-50 via-yellow-50 to-orange-50',   accent: 'text-amber-700',  border: 'border-amber-300'   },
  { slug: 'purpose-love-stones',       label: '恋愛運', emoji: '💗', tone: 'from-rose-50 via-pink-50 to-amber-50',      accent: 'text-rose-600',   border: 'border-rose-300'    },
  { slug: 'purpose-work-stones',       label: '仕事運', emoji: '💼', tone: 'from-sky-50 via-indigo-50 to-amber-50',      accent: 'text-sky-700',    border: 'border-sky-300'     },
  { slug: 'purpose-health-stones',     label: '健康運', emoji: '🌿', tone: 'from-emerald-50 via-lime-50 to-amber-50',    accent: 'text-emerald-700', border: 'border-emerald-300' },
  { slug: 'purpose-relation-stones',   label: '対人運', emoji: '🤝', tone: 'from-orange-50 via-amber-50 to-yellow-50',   accent: 'text-orange-700',  border: 'border-orange-300'  },
  { slug: 'purpose-protection-stones', label: '厄除け', emoji: '🛡️', tone: 'from-violet-50 via-purple-50 to-amber-50',   accent: 'text-violet-700',  border: 'border-violet-300'  },
];

// 「風水で開運」セクション — 方角・部屋・玄関・デスク。
const FENGSHUI_PICKS = [
  {
    slug: 'fengshui-direction-stones',
    label: '方角別',
    headline: '方角でえらぶ風水石',
    body: '東西南北＋中央。気の流れを整える、方位ごとの守り石。',
  },
  {
    slug: 'fengshui-room-stones',
    label: '部屋別',
    headline: 'お部屋でえらぶ風水石',
    body: 'リビング・寝室・キッチン。場所ごとの相性をまとめました。',
  },
  {
    slug: 'genkan-powerstone-guide',
    label: '玄関',
    headline: '玄関に置きたい石',
    body: '良い気を呼び込み、悪い気を入れない。玄関の風水入門。',
  },
  {
    slug: 'fengshui-desk-stones',
    label: 'デスク',
    headline: '仕事机に置く石',
    body: '集中力・対人運・金運。デスク風水で仕事運を底上げ。',
  },
];

// 「贈り物・ギフト」セクション — ギフト3本。
const GIFT_PICKS = [
  {
    slug: 'powerstone-gift-guide',
    label: 'ギフトガイド',
    headline: 'パワーストーンの贈り物',
    body: '相手別・予算別の選び方と、添えたいメッセージのヒント。',
  },
  {
    slug: 'birthday-gift-stones',
    label: 'お誕生日',
    headline: '誕生日に贈る石',
    body: '誕生石と誕生月の意味から、特別な一石をえらぶコツ。',
  },
  {
    slug: 'christmas-stones',
    label: 'クリスマス',
    headline: 'クリスマスに贈る石',
    body: '冬の聖夜にふさわしい、あたたかさを贈る石たち。',
  },
];

// 「まず行きたい！パワースポット TOP5」— 女性に人気・行きやすい神社を、縁結びを上位に編集部が選定。
const SPOT_TOP5 = [
  { slug: 'tokyo-daijingu', img: 'spot-tokyo-daijingu', name: '東京大神宮', hook: '縁結びで知られる、都心の神社' },
  { slug: 'izumo-taisha', img: 'spot-izumo-taisha', name: '出雲大社', hook: '縁結びの聖地として有名' },
  { slug: 'ise-jingu-power-spot', img: 'spot-ise-jingu', name: '伊勢神宮', hook: '日本人の心のふるさと。まず一度は' },
  { slug: 'meiji-jingu', img: 'spot-meiji-jingu', name: '明治神宮', hook: '都会の森で、心を整える' },
  { slug: 'itsukushima-jinja', img: 'spot-itsukushima', name: '厳島神社', hook: '祭神は三女神。海に立つ大鳥居が人気' },
  { slug: 'kasuga-taisha', img: 'spot-kasuga-taisha', name: '春日大社', hook: '朱の回廊と3000基の燈籠が並ぶ世界遺産' },
  { slug: 'enoshima-jinja', img: 'spot-enoshima', name: '江島神社', hook: '海に浮かぶ島の、金運・縁結びの社' },
];
const SPOT_RANK_STYLES = [
  { box: 'border-yellow-400 hover:border-yellow-600 from-yellow-100 via-yellow-50 to-white', text: 'text-yellow-800', hover: 'group-hover:text-yellow-800', img: 'border-yellow-200' },
  { box: 'border-red-400 hover:border-red-600 from-red-100 via-red-50 to-white', text: 'text-red-800', hover: 'group-hover:text-red-800', img: 'border-red-200' },
  { box: 'border-sky-400 hover:border-sky-600 from-sky-100 via-sky-50 to-white', text: 'text-sky-800', hover: 'group-hover:text-sky-800', img: 'border-sky-200' },
  { box: 'border-violet-400 hover:border-violet-600 from-violet-100 via-violet-50 to-white', text: 'text-violet-800', hover: 'group-hover:text-violet-800', img: 'border-violet-200' },
  { box: 'border-lime-400 hover:border-lime-600 from-lime-100 via-lime-50 to-white', text: 'text-lime-800', hover: 'group-hover:text-lime-800', img: 'border-lime-200' },
  { box: 'border-orange-400 hover:border-orange-600 from-orange-100 via-orange-50 to-white', text: 'text-orange-800', hover: 'group-hover:text-orange-800', img: 'border-orange-200' },
  { box: 'border-teal-400 hover:border-teal-600 from-teal-100 via-teal-50 to-white', text: 'text-teal-800', hover: 'group-hover:text-teal-800', img: 'border-teal-200' },
];
const SPOT_HUBS = [
  { slug: 'shrine-kinun-guide', g: 0, label: '💰 金運アップ', box: 'border-orange-400 hover:border-orange-600', bar: 'bg-orange-100 group-hover:bg-orange-200 text-orange-900' },
  { slug: 'shrine-enmusubi-guide', g: 0, label: '💕 ご縁・縁結び', box: 'border-pink-400 hover:border-pink-600', bar: 'bg-pink-100 group-hover:bg-pink-200 text-pink-900' },
  { slug: 'shrine-gakugyo-guide', g: 0, label: '📚 学業成就', box: 'border-purple-400 hover:border-purple-600', bar: 'bg-purple-100 group-hover:bg-purple-200 text-purple-900' },
  { slug: 'shrine-kenko-guide', g: 0, label: '🍑 健康・厄除け', box: 'border-green-400 hover:border-green-600', bar: 'bg-green-100 group-hover:bg-green-200 text-green-900' },
  { slug: 'shrine-milestone-guide', g: 0, label: '🌅 人生の節目', box: 'border-rose-400 hover:border-rose-600', bar: 'bg-rose-100 group-hover:bg-rose-200 text-rose-900' },
  { slug: 'shrine-shigoto-guide', g: 0, label: '🏹 仕事運・出世開運', box: 'border-blue-400 hover:border-blue-600', bar: 'bg-blue-100 group-hover:bg-blue-200 text-blue-900' },
  { slug: 'shrine-anime-guide', g: 0, label: '🎬 アニメ聖地', box: 'border-sky-300 hover:border-sky-500', bar: 'bg-sky-100 group-hover:bg-sky-200 text-sky-900' },
  { slug: 'shrine-tohoku-hokkaido-guide', g: 1, label: '❄️ 東北・北海道', box: 'border-cyan-500 hover:border-cyan-700', bar: 'bg-cyan-100 group-hover:bg-cyan-200 text-cyan-900' },
  { slug: 'shrine-kanto-guide', g: 1, label: '🗼 関東', box: 'border-violet-500 hover:border-violet-700', bar: 'bg-violet-100 group-hover:bg-violet-200 text-violet-900' },
  { slug: 'shrine-chubu-guide', g: 1, label: '🏔️ 中部', box: 'border-emerald-400 hover:border-emerald-600', bar: 'bg-emerald-100 group-hover:bg-emerald-200 text-emerald-900' },
  { slug: 'shrine-kansai-guide', g: 1, label: '🏯 関西', box: 'border-red-500 hover:border-red-700', bar: 'bg-red-100 group-hover:bg-red-200 text-red-900' },
  { slug: 'shrine-chugoku-shikoku-guide', g: 1, label: '🌊 中国・四国', box: 'border-fuchsia-500 hover:border-fuchsia-700', bar: 'bg-fuchsia-100 group-hover:bg-fuchsia-200 text-fuchsia-900' },
  { slug: 'shrine-kyushu-guide', g: 1, label: '🌺 九州・沖縄', box: 'border-yellow-500 hover:border-yellow-700', bar: 'bg-yellow-200 group-hover:bg-yellow-300 text-yellow-900' },
];
const SPOT_GROUPS = [
  { title: '🎯 目的から選ぶ', sub: '願いごとやテーマで探す', box: 'border-orange-300 bg-white', chip: 'bg-orange-500' },
  { title: '🗾 エリアから選ぶ', sub: '北から順に、行きたい地方で探す', box: 'border-sky-300 bg-white', chip: 'bg-sky-600' },
];
const SPOT_BUBBLES = [
  'あなたに会いたい神社が、きっとあるよ✨',
  '今日の一歩が、いい運につながるよ⛩️',
  '神社に行くだけで、心がふわっと軽くなるよ✨',
  '行きたい場所があるって、もう素敵なこと⛩️',
  '気になった神社が、今日のあなたの正解だよ⛩️',
];
const SPOT_RANK_BADGE = ['🥇', '🥈', '🥉', '🏅', '🏅', '🏅', '🏅'];

// 「お日さまのおすそわけ」— 不安解消＆風水＆実用の最新ガイド6本。
const FEATURED_SLUGS = [
  'powerstone-broken-meaning',
  'bad-combination-stones',
  'fake-stone-identification',
  'left-right-hand-powerstone',
  'fengshui-room-stones',
  'powerstone-gift-guide',
];

const STAMPS = [
  { f: 'cheer', a: 'CHEER UP!' },
  { f: 'good', a: 'GOOD!' },
  { f: 'good-morning', a: 'GOOD MORNING!' },
  { f: 'hello', a: 'HELLO!' },
  { f: 'believe', a: 'I BELIEVE U!' },
  { f: 'see-you', a: 'SEE YOU!' },
  { f: 'thank-you', a: 'THANK YOU!' },
  { f: 'yay', a: 'YAY!' },
];

export default function HomePage() {
  // ヒーロー画像をレスポンシブにプリロード。静的書き出し時の <head> に挿入される。
  ReactDOM.preload('/images/hero-crystals-480.webp', { as: 'image', fetchPriority: 'high', media: '(max-width: 480px)' });
  ReactDOM.preload('/images/hero-crystals-640.webp', { as: 'image', fetchPriority: 'high', media: '(min-width: 481px) and (max-width: 640px)' });
  ReactDOM.preload('/images/hero-crystals-960.webp', { as: 'image', fetchPriority: 'high', media: '(min-width: 641px) and (max-width: 960px)' });
  ReactDOM.preload('/images/hero-crystals.webp',     { as: 'image', fetchPriority: 'high', media: '(min-width: 961px)' });

  const posts = getAllPosts();

  // 日付降順そのままで最新10件。ピラー・ハブはお日さまのおすそわけ側で別途出す。
  const latest = posts.slice(0, 10);
  const featured = FEATURED_SLUGS
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden isolate">
        {/* レスポンシブ背景画像: 480w=27KB / 640w=47KB / 960w=102KB / 1376w=238KB */}
        <picture aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none opacity-80">
          <source media="(max-width: 480px)"  srcSet="/images/hero-crystals-480.webp" type="image/webp" />
          <source media="(max-width: 640px)"  srcSet="/images/hero-crystals-640.webp" type="image/webp" />
          <source media="(max-width: 960px)"  srcSet="/images/hero-crystals-960.webp" type="image/webp" />
          <img
            src="/images/hero-crystals.webp"
            alt=""
            width={1376}
            height={768}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center select-none"
          />
        </picture>
        <div className="max-w-6xl mx-auto px-4 pt-6 pb-10 md:pt-10 md:pb-14 text-center">
          {/* 文字が読みやすいよう、2か所だけ白い膜（写真は膜の外でそのまま見える） */}
          <div className="relative overflow-hidden isolate mx-auto max-w-[840px] rounded-[28px] bg-white border-[3px] border-[#e0a82e] shadow-[0_8px_22px_rgba(120,70,0,0.25)] px-3 md:px-4 pt-4 pb-1 [&>*:not(.glitter)]:relative [&>*:not(.glitter)]:z-[1]">
          <GlitterOverlay />
          <p className="inline-flex items-center justify-center gap-3 text-[#7a4a00] tracking-[0.3em] text-base md:text-xl font-extrabold">
            <SunOrnament className="w-5 h-5 md:w-6 md:h-6 text-amber-600" />
            <span>LUCKY SUN SHINE</span>
            <SunOrnament className="w-5 h-5 md:w-6 md:h-6 text-amber-600" />
          </p>
          <h1 className="mt-5 font-display text-3xl md:text-5xl font-extrabold text-ink-900 leading-tight">
            <span className="inline-flex items-center justify-center gap-3 md:gap-5">
              <span className="gold-shine">
                太陽のように<br className="md:hidden" />
                明るい毎日を。
              </span>
            </span>
          </h1>
          {/* Catchphrases */}
          <div className="mt-6 mx-auto max-w-[780px] flex items-center justify-center gap-3 md:gap-5 rounded-[28px] bg-white border-[3px] border-[#e0a82e] px-4 py-2 md:px-10 md:py-3 shadow-[0_8px_22px_rgba(120,70,0,0.25)]">
            <SunMascot
              size={112}
              src="/images/mascot-sun-morning.png"
              className="shrink-0 md:!w-52 md:!h-52 drop-shadow-[0_3px_6px_rgba(120,70,0,0.3)]"
              priority
              alt="太陽ちゃん（GOOD MORNING!）"
            />
            <div className="space-y-2 font-display font-black text-[#4a2c00] leading-snug text-left">
              <p className="text-base md:text-3xl">気分が上がれば、運気も上がる！</p>
              <p className="text-base md:text-3xl">あなたは、絶対運がいい！</p>
            </div>
          </div>
          </div>
          <div className="mt-6 mx-auto max-w-[840px] rounded-[28px] bg-[#E8F6FF] border-[3px] border-[#e0a82e] shadow-[0_8px_22px_rgba(120,70,0,0.25)] px-3 md:px-4 pt-3 pb-4">
          <div className="flex justify-center">
            <SunSpeechBubble>ようこそ☀️ あなたを待ってたよ！</SunSpeechBubble>
          </div>
          <p className="mt-6 max-w-2xl mx-auto text-ink-700 text-sm md:text-base leading-relaxed">
            パワーストーン・パワースポット・開運グッズ・運気アップ習慣。<br />
            日々の暮らしに「ちょっといい兆し」を取り入れるためのメディアです。
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {categories.map((c) => (
              <Link prefetch={false}
                key={c.slug}
                href={`/category/${c.slug}/`}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#f5b73b] to-[#e08e0b] border-2 border-[#b45f06] text-sm font-bold text-white shadow-[0_4px_10px_rgba(146,64,14,0.35)] hover:from-[#f0a825] hover:to-[#c97806] hover:-translate-y-0.5 transition-all"
              >
                <CategoryIcon slug={c.slug} className="w-4 h-4 text-white" />
                {c.title}
              </Link>
            ))}
          </div>
          </div>
          {/* Scroll cue */}
          <div className="mt-6 md:mt-8 flex justify-center" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              className="scroll-cue w-6 h-6 text-amber-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </section>

      <SunDivider />

      <div className="relative isolate [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1]">
        <PinkSparkle variant="dust" />
      {/* Daily message — 太陽ちゃんからの今日のひとこと */}
      <DailyMessage locale="ja" />

      {/* 🌟 1. LINEスタンプ告知 特大バナー（一番目立つ位置に配置） */}
      <div className="max-w-3xl mx-auto px-4 mt-10 md:mt-12 mb-8 md:mb-10">
        <div className="rounded-2xl bg-gradient-to-r from-green-300 via-emerald-200 to-green-300 p-[3px] shadow-sm hover:shadow-md transition-all duration-300">
          <div className="rounded-[13px] bg-white/95 px-4 py-4 md:px-6 text-center">
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-extrabold text-amber-500 leading-snug">
                <span className="inline-block align-middle rounded-full bg-[#06C755] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-white mr-2 shadow-sm">NEW</span>
                太陽ちゃんのLINEスタンプが登場！
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-ink-600 leading-relaxed">
                「GOOD MORNING!」「THANK YOU!」など、毎日使える開運デザインです。
              </p>
              <ul className="mt-3 grid grid-cols-4 sm:flex sm:flex-wrap justify-center gap-1.5 sm:gap-2" aria-label="Sun-chan LINE stickers">
                {STAMPS.map((n) => (
                  <li key={n.f}><img src={`/images/stamps/${n.f}.webp`} alt={n.a} width={160} height={160} loading="lazy" className="w-14 h-14 sm:w-[60px] sm:h-[60px] object-contain" /></li>
                ))}
              </ul>
              <a
                href="https://store.line.me/stickershop/product/31602987/ja"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center bg-[#06C755] text-white font-bold text-sm py-2 px-6 rounded-full shadow-sm hover:bg-green-600 hover:shadow-md transition-all duration-300"
              >
                LINE STOREでチェック（190円）
              </a>
            </div>
          </div>
        </div>
      </div>
      </div>

      <SunDivider />

      <div className="bg-white">
      <div className="pt-8 md:pt-10">
        <Year2027Band locale="ja" />
      </div>
      {/* 🔥 2. 今週の急上昇ランキング（間に挟んで視線をリセットさせる） */}
      <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="flex justify-center mb-4">
          <SunSpeechBubble>まず読んでほしい定番記事だよ✨</SunSpeechBubble>
        </div>
        <div className="text-center mb-8">
          <h2 className="mt-2 font-display text-2xl md:text-3xl font-extrabold text-ink-900">
            ✨ 定番の人気記事
          </h2>
          <p className="mt-3 text-sm md:text-base text-ink-700">
            直近3か月でよく読まれた記事を、アクセスの多い順に並べました。
          </p>
        </div>
        {/* TOP5に合わせて grid の列数を調整 (スマホ1列, タブレット2列, PC3列) */}
        <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {/* 🥇 1位 */}
          <Link prefetch={false} href="/blog/birthday-stone-365/" className="group block rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🥇</span><span className="text-sm font-extrabold text-amber-700">1位</span></div>
            <div className="text-[11px] font-bold tracking-widest text-amber-700 mb-1">まず読みたい定番！</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-amber-700 transition-colors">
              365日の誕生石一覧
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              あなたの誕生日の「守り石」を見つけて、運気を呼び込もう。
            </p>
          </Link>

          {/* 🥈 2位 */}
          <Link prefetch={false} href="/blog/zodiac-guardian-stone-chart/" className="group block rounded-2xl border-2 border-sky-400 bg-gradient-to-br from-sky-50 via-blue-50 to-sky-100 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🥈</span><span className="text-sm font-extrabold text-ink-500">2位</span></div>
            <div className="text-[11px] font-bold tracking-widest text-sky-700 mb-1">星座で選ぶ定番</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-sky-700 transition-colors">
              12星座の守護石・誕生石早見表
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              牡羊座〜魚座の守護石・相性石を早見表で一覧。あなたの星座の守り石を見つけよう。
            </p>
          </Link>

          {/* 🥉 3位 */}
          <Link prefetch={false} href="/blog/fengshui-direction-stones/" className="group block rounded-2xl border-2 border-pink-400 bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🥉</span><span className="text-sm font-extrabold text-orange-700">3位</span></div>
            <div className="text-[11px] font-bold tracking-widest text-pink-700 mb-1">風水の定番早見表</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-pink-700 transition-colors">
              方角別パワーストーン早見表
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              八方位×五行×願い別。置き場所で迷わない配置ガイド。
            </p>
          </Link>

          {/* 🏅 4位 */}
          <Link prefetch={false} href="/blog/amulet-accessories-shrines/" className="group block rounded-2xl border-2 border-emerald-400 bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🏅</span><span className="text-sm font-extrabold text-emerald-700">4位</span></div>
            <div className="text-[11px] font-bold tracking-widest text-emerald-700 mb-1">神社で選ぶ定番</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-emerald-700 transition-colors">
              アクセサリー型のお守りがある神社10選
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              指輪・ネックレス・ブレスレット別に、身につけて持ち歩けるお守りを授与する神社をまとめました。
            </p>
          </Link>

          {/* 🏅 5位 */}
          <Link prefetch={false} href="/blog/sazare-ishi-guide/" className="group block rounded-2xl border-2 border-orange-400 bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🏅</span><span className="text-sm font-extrabold text-sky-700">5位</span></div>
            <div className="text-[11px] font-bold tracking-widest text-orange-700 mb-1">浄化の定番アイテム</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-orange-700 transition-colors">
              さざれ石の使い方と寿命のサイン
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              浄化・インテリア・お守りの使い方から、交換時期・処分の仕方まで。
            </p>
          </Link>

          {/* 🔮 6枠目: 2027年の運勢 */}
          <Link prefetch={false} href="/blog/lucky-stones-2027/" className="group block rounded-2xl border-4 border-violet-500 bg-gradient-to-br from-violet-50 via-fuchsia-50 to-rose-50 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-3"><img src="/images/mascot-sheep-2027.png" alt="" width="360" height="358" loading="lazy" decoding="async" className="w-10 h-10 object-contain drop-shadow-sm" /><span className="text-sm font-extrabold text-violet-700">NEW</span></div>
            <div className="text-[11px] font-bold tracking-widest text-violet-700 mb-1">来年に備える一本</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-violet-700 transition-colors">
              2027年の運勢と開運パワーストーン
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              未年・九紫火星中宮の年に寄り添う石の選び方をまとめました。
            </p>
          </Link>
        </div>
      </ScrollReveal>
        <div className="max-w-6xl mx-auto px-4 pb-8 md:pb-12 text-center">
          <Link prefetch={false} href="/category/powerstones/" className="inline-flex items-center gap-1 text-sm md:text-base font-bold text-amber-700 hover:underline">
            パワーストーンの記事をもっと見る
            <span aria-hidden="true">→</span>
          </Link>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link prefetch={false} href="/category/powerstones/" className="rounded-full bg-white border border-amber-300 px-4 py-1.5 text-sm text-amber-800 hover:bg-amber-50 transition-colors">💎 パワーストーン</Link>
            <Link prefetch={false} href="/category/powerspots/" className="rounded-full bg-white border border-emerald-300 px-4 py-1.5 text-sm text-emerald-700 hover:bg-emerald-50 transition-colors">⛩️ パワースポット</Link>
            <Link prefetch={false} href="/category/lucky-goods/" className="rounded-full bg-white border border-orange-300 px-4 py-1.5 text-sm text-orange-700 hover:bg-orange-50 transition-colors">🍀 開運グッズ</Link>
            <Link prefetch={false} href="/category/luck-habits/" className="rounded-full bg-white border border-sky-300 px-4 py-1.5 text-sm text-sky-700 hover:bg-sky-50 transition-colors">🌅 運気アップ習慣</Link>
          </div>
        </div>
      </div>

      <SunDivider />

      {/* ⛩️ まず行きたいパワースポット（左: ランキング5位 / 右: 目的・エリア別ハブ） */}
      <div className="relative isolate [&>*:not(.spot-shine)]:relative [&>*:not(.spot-shine)]:z-[1] bg-[radial-gradient(ellipse_80%_75%_at_50%_45%,#fffef8_0%,#fffbe3_30%,#fff6cc_60%,#fff0b8_100%)] [box-shadow:0_0_0_100vmax_#FFF0B8] [clip-path:inset(0_-100vmax)]">
      <SpotShine />
      <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 -mt-10 pt-[26px] pb-0">
        <div className="flex justify-center mb-3">
          <RotatingSpeechBubble messages={SPOT_BUBBLES} />
        </div>
        <div className="text-center mb-8 md:mb-[50px]">
          <h2 className="mt-1 font-display text-2xl md:text-3xl font-extrabold text-ink-900">
            ⛩️ 新年に行くところはもう決まった！？
          </h2>
          <p className="mt-2 text-sm md:text-base text-ink-700">
            縁結びや心を整えたい日に。おすすめ神社を選びました。
          </p>
        </div>
        <div className="grid gap-6 lg:gap-8">
          <ol className="grid gap-3 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4 lg:gap-x-6">
            {SPOT_TOP5.map((spot, i) => {
              const st = SPOT_RANK_STYLES[i];
              return (
                <li key={spot.slug}>
                  <Link prefetch={false} href={`/blog/${spot.slug}/`} className={`group flex items-center gap-4 rounded-2xl border-2 bg-gradient-to-br ${st.box} px-4 py-3 md:px-5 md:py-3.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300`}>
                    <span className="text-3xl md:text-4xl shrink-0 w-9 md:w-10 text-center drop-shadow-sm" aria-hidden="true">{SPOT_RANK_BADGE[i]}</span>
                    <img
                      src={`/images/ranking/${spot.img}.webp`}
                      alt={`${spot.name}の水彩イラスト`}
                      width="320"
                      height="320"
                      loading="lazy"
                      decoding="async"
                      className={`w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover shrink-0 border ${st.img}`}
                    />
                    <div className="min-w-0">
                      <div className={`text-xs md:text-sm font-extrabold ${st.text}`}>{i + 1}位</div>
                      <h3 className={`font-display text-lg md:text-2xl font-extrabold text-ink-900 leading-snug ${st.hover} transition-colors`}>
                        {spot.name}
                      </h3>
                      <p className="text-xs md:text-base text-ink-700 leading-snug">{spot.hook}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link prefetch={false} href="/blog/hitsuji-jinja-2027/" className="group flex items-center gap-3 md:gap-4 rounded-2xl border-[3px] border-amber-500 bg-gradient-to-br from-pink-50 via-violet-50 to-yellow-50 px-4 py-3 md:px-5 md:py-3.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <img src="/images/icon-fuji-sunrise-160.webp" alt="" width="160" height="160" loading="lazy" decoding="async" className="w-12 h-12 md:w-14 md:h-14 object-contain shrink-0 drop-shadow-sm" />
                <img
                  src="/images/ranking/spot-hitsuji-2027.webp"
                  alt="親子のひつじと、お正月飾りの水彩イラスト"
                  width="320"
                  height="320"
                  loading="lazy"
                  decoding="async"
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover shrink-0 border border-amber-300"
                />
                <div className="min-w-0">
                  <div className="text-xs md:text-sm font-extrabold text-violet-700">🌟 特別枠｜2027年は未年</div>
                  <h3 className="font-display text-lg md:text-2xl font-extrabold text-ink-900 leading-snug group-hover:text-violet-700 transition-colors">
                    ひつじの神社・寺院
                  </h3>
                  <p className="text-xs md:text-base text-ink-700 leading-snug">羊神社・七社神社・下鴨神社ほか</p>
                </div>
              </Link>
            </li>
          </ol>
          <div className="grid gap-4 lg:gap-6">
            {SPOT_GROUPS.map((g, gi) => (
              <section key={gi} className={`rounded-3xl border-2 p-3 md:p-4 ${g.box}`}>
                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className={`rounded-full px-4 py-1 text-sm md:text-base font-extrabold text-white ${g.chip}`}>{g.title}</h3>
                  <p className="text-xs md:text-sm text-ink-700">{g.sub}</p>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
                  {SPOT_HUBS.filter((h) => h.g === gi).map((h, hi, arr) => (
                    <Link prefetch={false} key={h.slug} href={`/blog/${h.slug}/`} className={`group flex flex-col overflow-hidden rounded-2xl border-[3px] bg-white ${h.box} shadow-sm hover:shadow-md transition-all duration-300${arr.length % 2 === 1 && hi === arr.length - 1 ? ' col-span-2 justify-self-center w-[calc(50%-0.375rem)] lg:col-span-1 lg:col-start-2 lg:w-auto lg:justify-self-stretch' : ''}`}>
                    <img
                      src={`/images/cards/${h.slug}-wide.webp`}
                      alt={`${h.label.replace(/^\S+\s/, '')}のパワースポット神社まとめ`}
                      width="1290"
                      height="600"
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[1290/600] object-cover"
                    />
                    <span className={`flex-1 flex items-center justify-center px-2 py-2 text-sm font-extrabold transition-colors ${h.bar}`}>
                      {h.label} <span aria-hidden="true" className="ml-1">→</span>
                    </span>
                  </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
        <div className="mt-12 pb-14 text-center">
          <Link prefetch={false} href="/category/powerspots/" className="inline-flex items-center gap-2 rounded-full bg-white border-[3px] border-[#E0A82E] px-8 md:px-10 py-3 md:py-3.5 text-base md:text-lg font-extrabold text-[#5a3a00] shadow-[0_6px_16px_rgba(180,120,0,0.25)] hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(180,120,0,0.3)] transition-all">
            パワースポットをもっと見る
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </ScrollReveal>
      </div>

      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#D3EFFF] [box-shadow:0_0_0_100vmax_#D3EFFF] [clip-path:inset(0_-100vmax)]">
      <PinkSparkle variant="dust" />
      <SunDivider />

      {/* 🔮 九星気学 本命星診断への導線 */}
      <div className="max-w-6xl mx-auto px-4 mb-10 md:mb-14">
        <div className="flex justify-center mb-8 md:mb-11">
          <SunSpeechBubble mascotSrc="/images/mascot-sun-good.png" size={80} large>あなたの事を知るのに役に立つかも</SunSpeechBubble>
        </div>
        <div className="grid gap-4 md:gap-6 md:grid-cols-2 items-stretch">
        <Link prefetch={false}
          href="/kyusei/"
          className="group block h-full rounded-2xl overflow-hidden border-2 border-[#34C38F] bg-gradient-to-br from-[#EFFCF6] to-[#C9F3DE] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300 ease-out"
        >
          <div className="grid gap-4 grid-cols-[auto_minmax(0,1fr)] items-center p-5 md:p-6 h-full">
            <div className="flex items-center justify-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/80 flex items-center justify-center shadow-inner text-4xl md:text-5xl" aria-hidden="true">
                <CrystalBall className="w-11 h-11 md:w-14 md:h-14" />
              </div>
            </div>
            <div>
              <p className="inline-flex items-center gap-2 text-emerald-700 text-xs font-bold tracking-widest">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>NEW</span>
              </p>
              <h3 className="mt-2 font-display text-lg md:text-xl font-extrabold text-ink-900 leading-snug group-hover:text-emerald-700 transition-colors">
                九星気学 本命星診断
              </h3>
              <p className="mt-2 text-sm text-ink-700 leading-relaxed">
                生年月日を入れるだけで、あなたの本命星・性格・ラッキーストーン・今年の吉方位がわかるよ☀️
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-emerald-700 group-hover:underline">
                本命星を調べる
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>
        <div className="relative h-full rounded-2xl border-2 border-[#F2B705] bg-gradient-to-br from-[#FFFDE6] to-[#FFF09E] shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-5 md:p-6 flex flex-col justify-center">
          <span className="absolute top-3 right-4 text-[10px] font-bold tracking-widest text-ink-500 bg-white border border-amber-200 rounded px-1.5 py-0.5">PR</span>
          <p className="text-amber-800 text-xs font-bold tracking-widest">プロに相談</p>
          <h3 className="mt-2 font-display text-lg md:text-xl font-extrabold text-ink-900 leading-snug">電話占いデスティニー</h3>
          <p className="mt-2 text-sm text-ink-700 leading-relaxed">診断のあとは、プロの占い師さんにじっくり相談してみるのもいいかも✨</p>
          <div className="mt-3">
            <a href={A8_LINK} target="_blank" rel="sponsored noopener nofollow" className="inline-block bg-orange-400 text-white text-sm font-bold py-2.5 px-5 rounded-full hover:bg-orange-500 hover:shadow-md transition-all duration-300">電話占いで相談してみる</a>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img border="0" width="1" height="1" src={A8_IMPRESSION} alt="" />
          </div>
          <p className="mt-2 text-[11px] text-ink-500">無料登録でお試し鑑定を体験できます。特典の内容は公式サイトでご確認ください。</p>
        </div>
        </div>
      </div>

      <SunDivider />
      </div>

      {/* Categories */}
      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#F8F3FF] [box-shadow:0_0_0_100vmax_#F8F3FF] [clip-path:inset(0_-100vmax)]">
        <PinkSparkle variant="milky" />
        <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 py-10 md:py-12">
          <div className="mb-5">
            <SunSpeechBubble>どこから運気上げる？</SunSpeechBubble>
          </div>
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
              <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
              <span>今日の運、どこから上げる？</span>
            </h2>
            <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link prefetch={false}
                key={c.slug}
                href={`/category/${c.slug}/`}
                className={`group block rounded-2xl p-5 overflow-hidden border border-white/60 ${c.pastel.bg} shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300 ease-out`}
              >
                <CategoryIcon
                  slug={c.slug}
                  className={`w-10 h-10 mb-3 ${c.pastel.accent} transition-transform duration-500 ease-out group-hover:scale-105`}
                />
                <h3 className={`font-display font-bold text-lg ${c.pastel.accent} transition-colors`}>{c.title}</h3>
                <p className="mt-1 text-xs text-[#5A5A5A] leading-relaxed">{c.tagline}</p>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <PositiveBanner
        tone="pink"
        message="あなたは最高！"
        mascotSrc="/images/mascot-sun-yay.png"
      />

      {/* お悩み解決 — 不安に寄り添う4本 */}
      <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 py-12 md:py-14 bg-[#FFF3E6] [box-shadow:0_0_0_100vmax_#FFF3E6] [clip-path:inset(0_-100vmax)]">
        <div className="mb-5">
          <SunSpeechBubble>その不安、一緒にほどいていこ☀️</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>お悩み解決ガイド</span>
          </h2>
          <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          <p className="mt-3 ml-9 text-sm text-ink-500">
            「これって大丈夫？」と検索された方の多い質問に、まっすぐ答えます。
          </p>
        </div>
        <div className="grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <a
            href={A8_LINK}
            target="_blank"
            rel="sponsored noopener nofollow"
            className="group block overflow-hidden rounded-2xl border border-pink-300 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 ease-out"
          >
            <div className="bg-[#EC6AA5] px-5 py-1.5 text-xs font-bold text-white">PR｜プロの占い師に相談</div>
            <div className="p-5">
              <div className="text-3xl" aria-hidden="true">❤️</div>
              <h3 className="mt-3 font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug group-hover:text-pink-700 transition-colors">
                誰かに悩みを聞いてほしい
              </h3>
              <p className="mt-2 text-xs md:text-sm text-ink-700 leading-relaxed">
                恋愛・仕事・人間関係。石の話じゃない悩みも、聞いてもらえます。
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-pink-700 group-hover:underline">
                電話占いを見る
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </a>
          {WORRY_PICKS.map((pick) => (
            <Link prefetch={false}
              key={pick.slug}
              href={`/blog/${pick.slug}/`}
              className="group block rounded-2xl border border-amber-200 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 hover:border-amber-400 transition-all duration-300 ease-out"
            >
              <div className="text-3xl" aria-hidden="true">{pick.emoji}</div>
              <h3 className="mt-3 font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug group-hover:text-amber-700 transition-colors">
                {pick.headline}
              </h3>
              <p className="mt-2 text-xs md:text-sm text-ink-700 leading-relaxed">
                {pick.body}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-700 group-hover:underline">
                読む
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>

      {/* 目的から探す — 6部作の purpose ハブ */}
      <ScrollReveal as="section" delay={50} className="max-w-6xl mx-auto px-4 py-12 md:py-14 bg-[#FFEAF2] [box-shadow:0_0_0_100vmax_#FFEAF2] [clip-path:inset(0_-100vmax)]">
        <div className="mb-5">
          <SunSpeechBubble>叶えたい運から選んでみて✨</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>目的から探す</span>
          </h2>
          <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          <p className="mt-3 ml-9 text-sm text-ink-500">
            金運・恋愛・仕事・健康・対人・厄除け。今いちばん欲しい運から、相性のいい石を探せます。
          </p>
        </div>
        <div className="grid gap-3 md:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {PURPOSE_PICKS.map((pick) => (
            <Link prefetch={false}
              key={pick.slug}
              href={`/blog/${pick.slug}/`}
              className={`group block rounded-2xl border ${pick.border} bg-gradient-to-br ${pick.tone} p-4 md:p-5 text-center shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300 ease-out`}
            >
              <div className="text-3xl md:text-4xl" aria-hidden="true">{pick.emoji}</div>
              <h3 className={`mt-2 font-display text-sm md:text-base font-extrabold ${pick.accent}`}>
                {pick.label}
              </h3>
              <span className="mt-1 block text-[10px] md:text-xs text-ink-500 group-hover:underline">
                石を見る →
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>

      {/* 風水で開運 — 方角・部屋・玄関・デスク */}
      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#E4F5EC] [box-shadow:0_0_0_100vmax_#E4F5EC] [clip-path:inset(0_-100vmax)]">
      <PinkSparkle variant="flow" />
      <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 py-12 md:py-14">
        <div className="mb-5">
          <SunSpeechBubble>気の流れ、整えていこ〜🌬️</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>風水で開運</span>
          </h2>
          <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          <p className="mt-3 ml-9 text-sm text-ink-500">
            方角・お部屋・玄関・デスク。住まいと働く場所から、運気の通り道を整えます。
          </p>
        </div>
        <div className="grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FENGSHUI_PICKS.map((pick) => (
            <Link prefetch={false}
              key={pick.slug}
              href={`/blog/${pick.slug}/`}
              className="group block rounded-2xl border-2 border-emerald-400 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 hover:border-emerald-600 transition-all duration-300 ease-out"
            >
              <div className="text-[11px] font-bold tracking-widest text-emerald-700">
                {pick.label}
              </div>
              <h3 className="mt-2 font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug group-hover:text-emerald-700 transition-colors">
                {pick.headline}
              </h3>
              <p className="mt-2 text-xs md:text-sm text-[#2b2b2b] leading-relaxed">
                {pick.body}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 group-hover:underline">
                読む
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>
      </div>

      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#FFD6E4] [box-shadow:0_0_0_100vmax_#FFD6E4] [clip-path:inset(0_-100vmax)]">
      <PinkSparkle />
      <PositiveBanner tone="peach" message="今日という日に感謝！" />

      {/* Latest posts + sidebar popular */}
      <ScrollReveal as="section" delay={100} className="cv-section-lg max-w-6xl mx-auto px-4 py-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <div className="mb-5">
            <SunSpeechBubble>ちょっと運気を上げたい日に、どうぞ✨</SunSpeechBubble>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
            <div className="w-full sm:w-auto">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-900 flex items-center gap-3">
                <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
                <span>今日読みたい、開運のはなし</span>
              </h2>
              <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
            </div>
            <Link prefetch={false} href="/blog/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 text-white font-bold text-sm shadow-[0_4px_14px_rgba(245,158,11,0.35)] hover:bg-amber-600 hover:shadow-[0_8px_22px_rgba(245,158,11,0.45)] transition-all shrink-0 mb-1">
              すべての記事を見る
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          {latest.length === 0 ? (
            <p className="text-ink-500 text-sm">記事を準備中です。</p>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                {latest.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
              <div className="mt-8 text-center">
                <Link prefetch={false}
                  href="/blog/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 text-white font-bold text-sm shadow-[0_4px_14px_rgba(245,158,11,0.35)] hover:bg-amber-600 hover:shadow-[0_8px_22px_rgba(245,158,11,0.45)] transition-all"
                >
                  すべての記事を見る
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </>
          )}
        </div>
        <div className="space-y-6">
          <PopularPosts limit={5} />
        </div>
      </ScrollReveal>
      </div>

      {/* 季節の特集 — 今の季節(冬) */}
      <WinterBand>
      <ScrollReveal as="section" className="cv-section max-w-6xl mx-auto px-4 py-12 md:py-14">
        <Link prefetch={false}
          href="/blog/winter-stones/"
          className="group block rounded-2xl overflow-hidden border border-indigo-200 bg-gradient-to-br from-indigo-50 via-sky-50 to-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300 ease-out"
        >
          <div className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] items-center p-6 md:p-8">
            <div className="flex items-center justify-center">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/80 flex items-center justify-center shadow-inner text-4xl md:text-5xl" aria-hidden="true">
                ❄️
              </div>
            </div>
            <div>
              <p className="inline-flex items-center gap-2 text-indigo-700 text-xs font-bold tracking-widest">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>SEASONAL</span>
              </p>
              <h3 className="mt-2 font-display text-xl md:text-2xl font-extrabold text-ink-900 leading-snug group-hover:text-indigo-700 transition-colors">
                冬にぴったりのパワーストーン
              </h3>
              <p className="mt-3 text-sm md:text-base text-ink-700 leading-relaxed">
                澄んだ空気・静かな夜・年末年始の願掛け。凛とした色の石たちが、冬のひとときにそっと寄り添います。
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-indigo-700 group-hover:underline">
                冬の特集を読む
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>
      </ScrollReveal>
      </WinterBand>

      {/* 贈り物・ギフト — ギフト3本 */}
      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#FFD9E6] [box-shadow:0_0_0_100vmax_#FFD9E6] [clip-path:inset(0_-100vmax)]">
      <PinkSparkle variant="gift" />
      <ScrollReveal as="section" className="cv-section max-w-6xl mx-auto px-4 py-12 md:py-14">
        <div className="mb-5">
          <SunSpeechBubble>大切なあの人に贈ろ🎁</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>贈り物・ギフトガイド</span>
          </h2>
          <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          <p className="mt-3 ml-9 text-sm text-ink-500">
            誕生日・クリスマス・記念日。気持ちが伝わる石の選び方をまとめました。
          </p>
        </div>
        <div className="grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GIFT_PICKS.map((pick) => (
            <Link prefetch={false}
              key={pick.slug}
              href={`/blog/${pick.slug}/`}
              className="group block rounded-2xl border-2 border-[#EC6AA5] bg-white p-5 md:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 hover:border-[#D94A8A] transition-all duration-300 ease-out"
            >
              <div className="text-[11px] font-bold tracking-widest text-rose-700">
                {pick.label}
              </div>
              <h3 className="mt-2 font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug group-hover:text-rose-700 transition-colors">
                {pick.headline}
              </h3>
              <p className="mt-2 text-xs md:text-sm text-ink-700 leading-relaxed">
                {pick.body}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-rose-700 group-hover:underline">
                読む
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>
      </div>

      <PositiveBanner
        tone="cream"
        message="大丈夫、うまくいく！"
        mascotSrc="/images/mascot-sun-good.png"
      />

      {/* YouTube channel intro */}
      <ScrollReveal as="section" delay={100} className="cv-section max-w-6xl mx-auto px-4 py-16">
        <div className="mb-5">
          <SunSpeechBubble>ちょっと寄ってって〜</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>ちょっと寄ってって</span>
          </h2>
          <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
        </div>
        <Link prefetch={false}
          href="/recommend-youtube/"
          className="group block rounded-2xl overflow-hidden border border-amber-200 bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300 ease-out"
        >
          <div className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] items-center p-6 md:p-8">
            <div className="flex items-center justify-center">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/80 flex items-center justify-center shadow-inner">
                <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12 text-rose-500" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6a3 3 0 0 0-2.1 2.1C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </div>
            </div>
            <div>
              <p className="inline-flex items-center gap-2 text-amber-700 text-xs font-bold tracking-widest">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>RECOMMEND</span>
              </p>
              <h3 className="mt-2 font-display text-xl md:text-2xl font-extrabold text-ink-900 leading-snug group-hover:text-amber-700 transition-colors">
                開運に役立つおすすめYouTubeチャンネル
              </h3>
              <p className="mt-3 text-sm md:text-base text-ink-700 leading-relaxed">
                神社・パワースポット・占い・パワーストーン――。
                記事だけでは伝わらない空気感や語り手の熱量は、動画でしか得られないもの。
                Lucky Sun Shine が実際に視聴している、本当に学びになる4チャンネルを厳選して紹介します。
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-amber-700 group-hover:underline">
                おすすめチャンネルを見る
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>
      </ScrollReveal>

      <PositiveBanner
        tone="gold"
        message="人生を楽しもう！"
        mascotSrc="/images/mascot-sun-cheer.png"
      />
    </>
  );
}
