import ReactDOM from 'react-dom';
import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { mainCategories as categories } from '@/lib/categories';
import PostCard from '@/components/PostCard';
import PopularPosts from '@/components/PopularPosts';
import CategoryIcon from '@/components/CategoryIcon';
import SunOrnament from '@/components/icons/SunOrnament';
import GlitterOverlay from '@/components/GlitterOverlay';
import Sparkles from '@/components/icons/Sparkles';
import SunDivider from '@/components/SunDivider';
import ScrollReveal from '@/components/ScrollReveal';
import PositiveBanner from '@/components/PositiveBanner';
import CrystalBall from '@/components/CrystalBall';
import WinterBand from '@/components/WinterBand';
import SunMascot from '@/components/SunMascot';
import SunSpeechBubble from '@/components/SunSpeechBubble';
import DailyMessage from '@/components/DailyMessage';
import PinkSparkle from '@/components/PinkSparkle';
import Year2027Band from '@/components/Year2027Band';
import SpotTop5 from '@/components/SpotTop5';

export const metadata = {
  title: 'Lucky Sun Shine | Crystals, Power Spots & Good Luck Guide',
  description:
    'Discover the latest info on crystals, power spots, lucky items, and habits to boost your fortune. Start your lucky action today!',
};

// カテゴリ名の英語変換用辞書
const categoryEnMap = {
  'パワーストーン': { title: 'Crystals', tagline: 'A complete guide to stones and their meanings.' },
  'パワースポット': { title: 'Power Spots', tagline: 'Sacred places filled with nature\'s energy.' },
  '開運グッズ': { title: 'Lucky Items', tagline: 'Everyday items to invite good fortune.' },
  '運気アップ習慣': { title: 'Good Luck Habits', tagline: 'Small daily routines to brighten your life.' },
};

const WORRY_PICKS = [
  {
    slug: 'powerstone-broken-meaning',
    emoji: '💔',
    headline: 'My stone broke...',
    body: 'Is it taking the fall for me? Understand the meaning and your next steps.',
  },
  {
    slug: 'bad-combination-stones',
    emoji: '⚠️',
    headline: 'Bad combinations?',
    body: 'The truth about stones that supposedly don\'t mix well together.',
  },
  {
    slug: 'fake-stone-identification',
    emoji: '🔍',
    headline: 'How to spot fakes',
    body: 'Imitations, treatments, and synthetics: A beginner\'s guide to identifying stones.',
  },
  {
    slug: 'left-right-hand-powerstone',
    emoji: '🤲',
    headline: 'Left or right hand?',
    body: 'Does the meaning change? How to choose which wrist to wear your bracelet on.',
  },
];

const PURPOSE_PICKS = [
  { slug: 'purpose-money-stones',      label: 'Wealth',       emoji: '💰', tone: 'from-amber-50 via-yellow-50 to-orange-50',   accent: 'text-amber-700',  border: 'border-amber-300'   },
  { slug: 'purpose-love-stones',       label: 'Love',         emoji: '💗', tone: 'from-rose-50 via-pink-50 to-amber-50',      accent: 'text-rose-600',   border: 'border-rose-300'    },
  { slug: 'purpose-work-stones',       label: 'Career',       emoji: '💼', tone: 'from-sky-50 via-indigo-50 to-amber-50',      accent: 'text-sky-700',    border: 'border-sky-300'     },
  { slug: 'purpose-health-stones',     label: 'Health',       emoji: '🌿', tone: 'from-emerald-50 via-lime-50 to-amber-50',    accent: 'text-emerald-700', border: 'border-emerald-300' },
  { slug: 'purpose-relation-stones',   label: 'Relations',    emoji: '🤝', tone: 'from-orange-50 via-amber-50 to-yellow-50',   accent: 'text-orange-700',  border: 'border-orange-300'  },
  { slug: 'purpose-protection-stones', label: 'Protection',   emoji: '🛡️', tone: 'from-violet-50 via-purple-50 to-amber-50',   accent: 'text-violet-700',  border: 'border-violet-300'  },
];

const FENGSHUI_PICKS = [
  {
    slug: 'fengshui-direction-stones',
    label: 'By Direction',
    headline: 'Stones by Direction',
    body: 'North, South, East, West, and Center. Guardian stones for every direction.',
  },
  {
    slug: 'fengshui-room-stones',
    label: 'By Room',
    headline: 'Stones for Every Room',
    body: 'Living room, bedroom, kitchen. The best stone matches for each space.',
  },
  {
    slug: 'genkan-powerstone-guide',
    label: 'Entrance',
    headline: 'Entrance Feng Shui',
    body: 'Invite good energy and block the bad. A beginner guide to entrance stones.',
  },
  {
    slug: 'fengshui-desk-stones',
    label: 'Desk',
    headline: 'Stones for Your Desk',
    body: 'Focus, relationships, and wealth. Boost your career with desk Feng Shui.',
  },
];

const GIFT_PICKS = [
  {
    slug: 'powerstone-gift-guide',
    label: 'Gift Guide',
    headline: 'Crystal Gift Guide',
    body: 'How to choose by recipient and budget, plus message ideas to include.',
  },
  {
    slug: 'birthday-gift-stones',
    label: 'Birthdays',
    headline: 'Birthday Stones',
    body: 'Tips for choosing a special stone based on birthstones and birth months.',
  },
  {
    slug: 'christmas-stones',
    label: 'Christmas',
    headline: 'Christmas Stones',
    body: 'Warm and beautiful stones perfect for a holy winter night gift.',
  },
];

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

export default function EnHomePage() {
  ReactDOM.preload('/images/hero-crystals-480.webp', { as: 'image', fetchPriority: 'high', media: '(max-width: 480px)' });
  ReactDOM.preload('/images/hero-crystals-640.webp', { as: 'image', fetchPriority: 'high', media: '(min-width: 481px) and (max-width: 640px)' });
  ReactDOM.preload('/images/hero-crystals-960.webp', { as: 'image', fetchPriority: 'high', media: '(min-width: 641px) and (max-width: 960px)' });
  ReactDOM.preload('/images/hero-crystals.webp',     { as: 'image', fetchPriority: 'high', media: '(min-width: 961px)' });

  // 英語ロケールを指定して記事を取得
  const posts = getAllPosts('en');
  const latest = posts.slice(0, 10);
  const featured = FEATURED_SLUGS
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden isolate">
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
                Brighten your days <br className="md:hidden" />
                like the sun.
              </span>
            </span>
          </h1>
          <div className="mt-6 mx-auto max-w-[780px] flex items-center justify-center gap-3 md:gap-5 rounded-[28px] bg-white border-[3px] border-[#e0a82e] px-4 py-2 md:px-10 md:py-3 shadow-[0_8px_22px_rgba(120,70,0,0.25)]">
            <SunMascot
              size={112}
              src="/images/mascot-sun-morning.png"
              className="shrink-0 md:!w-52 md:!h-52 drop-shadow-[0_3px_6px_rgba(120,70,0,0.3)]"
              priority
              alt="Sun-chan (GOOD MORNING!)"
            />
            <div className="space-y-2 font-display font-black text-[#4a2c00] leading-snug text-left">
              <p className="text-lg md:text-2xl">When your mood goes up, your luck goes up!</p>
              <p className="text-lg md:text-2xl">You are absolutely lucky!</p>
            </div>
          </div>
          </div>
          <div className="mt-6 mx-auto max-w-[840px] rounded-[28px] bg-[#E8F6FF] border-[3px] border-[#e0a82e] shadow-[0_8px_22px_rgba(120,70,0,0.25)] px-3 md:px-4 pt-3 pb-4">
          <div className="flex justify-center">
            <SunSpeechBubble>Welcome☀️ I've been waiting for you!</SunSpeechBubble>
          </div>
          <p className="mt-6 max-w-2xl mx-auto text-ink-700 text-sm md:text-base leading-relaxed">
            Crystals, power spots, lucky items, and good luck habits.<br />
            A media dedicated to bringing a "little good omen" into your daily life.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {categories.map((c) => {
              const catInfo = categoryEnMap[c.title] || { title: c.title };
              return (
                <Link prefetch={false}
                  key={c.slug}
                  href={`/category/${c.slug}/`}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#f5b73b] to-[#e08e0b] border-2 border-[#b45f06] text-sm font-bold text-white shadow-[0_4px_10px_rgba(146,64,14,0.35)] hover:from-[#f0a825] hover:to-[#c97806] hover:-translate-y-0.5 transition-all"
                >
                  <CategoryIcon slug={c.slug} className="w-4 h-4 text-white" />
                  {catInfo.title}
                </Link>
              );
            })}
          </div>
          </div>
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
      <DailyMessage locale="en" />

      {/* LINE Stickers */}
      <div className="max-w-3xl mx-auto px-4 mt-10 md:mt-12 mb-8 md:mb-10">
        <div className="rounded-2xl bg-gradient-to-r from-green-300 via-emerald-200 to-green-300 p-[3px] shadow-sm hover:shadow-md transition-all duration-300">
          <div className="rounded-[13px] bg-white/95 px-4 py-4 md:px-6 text-center">
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-extrabold text-amber-500 leading-snug">
                <span className="inline-block align-middle rounded-full bg-[#06C755] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-white mr-2 shadow-sm">NEW</span>
                Sun-chan LINE Stickers are out!
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-ink-600 leading-relaxed">
                Lucky-charm designs for everyday chats, like "GOOD MORNING!" and "THANK YOU!".
              </p>
              <ul className="mt-3 grid grid-cols-4 sm:flex sm:flex-wrap justify-center gap-1.5 sm:gap-2" aria-label="Sun-chan LINE stickers">
                {STAMPS.map((n) => (
                  <li key={n.f}><img src={`/images/stamps/${n.f}.webp`} alt={n.a} width={160} height={160} loading="lazy" className="w-14 h-14 sm:w-[60px] sm:h-[60px] object-contain" /></li>
                ))}
              </ul>
              <a
                href="https://store.line.me/stickershop/product/31602987/en"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center bg-[#06C755] text-white font-bold text-sm py-2 px-6 rounded-full shadow-sm hover:bg-green-600 hover:shadow-md transition-all duration-300"
              >
                Check it out on LINE STORE
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Trending */}
      <div className="bg-white">
      <div className="pt-8 md:pt-10">
        <Year2027Band locale="en" />
      </div>
      <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="flex justify-center mb-4">
          <SunSpeechBubble>Our go-to reads, picked for you!✨</SunSpeechBubble>
        </div>
        <div className="text-center mb-8">
          <h2 className="mt-2 font-display text-2xl md:text-3xl font-extrabold text-ink-900">
            ✨ Classic Favorites
          </h2>
          <p className="mt-3 text-sm md:text-base text-ink-700">
            A handpicked selection of classic articles on Lucky Sun Shine!
          </p>
        </div>
        <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {/* 🥇 #1 */}
          <Link prefetch={false} href="/en/blog/birthday-stone-365/" className="group block rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🥇</span><span className="text-sm font-extrabold text-amber-700">#1</span></div>
            <div className="text-[11px] font-bold tracking-widest text-amber-700 mb-1">A CLASSIC TO START WITH</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-amber-700 transition-colors">
              365 Days of Birthstones
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              Find your birth date's guardian stone and invite good fortune.
            </p>
          </Link>

          {/* 🥈 #2 */}
          <Link prefetch={false} href="/en/blog/zodiac-guardian-stone-chart/" className="group block rounded-2xl border-2 border-sky-400 bg-gradient-to-br from-sky-50 via-blue-50 to-sky-100 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🥈</span><span className="text-sm font-extrabold text-ink-500">#2</span></div>
            <div className="text-[11px] font-bold tracking-widest text-sky-700 mb-1">FIND YOUR ZODIAC STONE</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-sky-700 transition-colors">
              Zodiac Guardian Stones and Birthstones Chart
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              Guardian and compatible stones for all 12 signs, Aries to Pisces, in one quick chart.
            </p>
          </Link>

          {/* 🥉 #3 */}
          <Link prefetch={false} href="/en/blog/fengshui-direction-stones/" className="group block rounded-2xl border-2 border-pink-400 bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🥉</span><span className="text-sm font-extrabold text-orange-700">#3</span></div>
            <div className="text-[11px] font-bold tracking-widest text-pink-700 mb-1">FENG SHUI QUICK CHART</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-pink-700 transition-colors">
              Feng Shui Stones by Direction
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              Eight directions × five elements × wishes. A placement guide so you never wonder where to put them.
            </p>
          </Link>

          {/* 🏅 #4 */}
          <Link prefetch={false} href="/en/blog/amulet-accessories-shrines/" className="group block rounded-2xl border-2 border-emerald-400 bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🏅</span><span className="text-sm font-extrabold text-emerald-700">#4</span></div>
            <div className="text-[11px] font-bold tracking-widest text-emerald-700 mb-1">CHOOSE BY SHRINE</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-emerald-700 transition-colors">
              10 Shrines with Wearable Lucky Charms
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              Rings, necklaces and bracelets: shrines that offer lucky charms (omamori) you can wear and carry.
            </p>
          </Link>

          {/* 🏅 #5 */}
          <Link prefetch={false} href="/en/blog/sazare-ishi-guide/" className="group block rounded-2xl border-2 border-orange-400 bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50 p-4 md:p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2"><span className="text-3xl drop-shadow-sm">🏅</span><span className="text-sm font-extrabold text-sky-700">#5</span></div>
            <div className="text-[11px] font-bold tracking-widest text-orange-700 mb-1">PURIFICATION STAPLE</div>
            <h3 className="font-display text-base md:text-lg font-extrabold text-ink-900 leading-snug [text-wrap:balance] [word-break:auto-phrase] group-hover:text-orange-700 transition-colors">
              Sazare-ishi Guide: Uses and Lifespan
            </h3>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed line-clamp-2">
              From purification to interior and charm use, plus when to replace and how to dispose of them.
            </p>
          </Link>
        </div>
      </ScrollReveal>
      </div>
      </div>

      <SunDivider />

      <SpotTop5 locale="en" />

      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#D3EFFF] [box-shadow:0_0_0_100vmax_#D3EFFF] [clip-path:inset(0_-100vmax)]">
      <PinkSparkle variant="dust" />
      <SunDivider />

      {/* 🔮 Nine Star Ki Calculator entry point */}
      <div className="max-w-6xl mx-auto px-4 mb-10 md:mb-14">
        <div className="flex justify-center mb-8 md:mb-11">
          <SunSpeechBubble mascotSrc="/images/mascot-sun-good.png" size={80} large>This might help you get to know yourself</SunSpeechBubble>
        </div>
        <Link prefetch={false}
          href="/en/kyusei/"
          className="group block rounded-2xl overflow-hidden border-2 border-[#F08FB0] bg-gradient-to-br from-white to-[#E6F6FF] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300 ease-out"
        >
          <div className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] items-center p-6 md:p-8">
            <div className="flex items-center justify-center">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/80 flex items-center justify-center shadow-inner text-4xl md:text-5xl" aria-hidden="true">
                <CrystalBall className="w-14 h-14 md:w-16 md:h-16" />
              </div>
            </div>
            <div>
              <p className="inline-flex items-center gap-2 text-sky-700 text-xs font-bold tracking-widest">
                <Sparkles className="w-4 h-4 text-sky-600" />
                <span>NEW</span>
              </p>
              <h3 className="mt-2 font-display text-xl md:text-2xl font-extrabold text-ink-900 leading-snug group-hover:text-sky-700 transition-colors">
                Nine Star Ki Calculator
              </h3>
              <p className="mt-3 text-sm md:text-base text-ink-700 leading-relaxed">
                Enter your birth date to find your main star, personality, lucky crystals, and this year's lucky directions ☀️
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-sky-700 group-hover:underline">
                Find your star
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>
      </div>

      <SunDivider />
      </div>

      {/* Categories */}
      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#F8F3FF] [box-shadow:0_0_0_100vmax_#F8F3FF] [clip-path:inset(0_-100vmax)]">
        <PinkSparkle variant="milky" />
        <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 py-10 md:py-12">
          <div className="mb-5">
            <SunSpeechBubble>Where to boost your luck?</SunSpeechBubble>
          </div>
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
              <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
              <span>Where should we boost your luck today?</span>
            </h2>
            <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => {
              const catInfo = categoryEnMap[c.title] || { title: c.title, tagline: c.tagline };
              return (
                <Link prefetch={false}
                  key={c.slug}
                  href={`/category/${c.slug}/`}
                  className={`group block rounded-2xl p-5 overflow-hidden border border-white/60 ${c.pastel.bg} shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300 ease-out`}
                >
                  <CategoryIcon
                    slug={c.slug}
                    className={`w-10 h-10 mb-3 ${c.pastel.accent} transition-transform duration-500 ease-out group-hover:scale-105`}
                  />
                  <h3 className={`font-display font-bold text-lg ${c.pastel.accent} transition-colors`}>{catInfo.title}</h3>
                  <p className="mt-1 text-xs text-[#5A5A5A] leading-relaxed">{catInfo.tagline}</p>
                </Link>
              );
            })}
          </div>
        </ScrollReveal>
      </div>

      <PositiveBanner
        tone="pink"
        message="You are awesome!"
        mascotSrc="/images/mascot-sun-yay.png"
      />

      {/* Troubleshooting Guides */}
      <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 py-12 md:py-14 bg-[#FFF3E6] [box-shadow:0_0_0_100vmax_#FFF3E6] [clip-path:inset(0_-100vmax)]">
        <div className="mb-5">
          <SunSpeechBubble>Let's untangle those worries☀️</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>Troubleshooting Guide</span>
          </h2>
          <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          <p className="mt-3 ml-9 text-sm text-ink-500">
            Straight answers to the most common "Is this okay?" questions.
          </p>
        </div>
        <div className="grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORRY_PICKS.map((pick) => (
            <Link prefetch={false}
              key={pick.slug}
              href={`/en/blog/${pick.slug}/`}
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
                Read
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>

      {/* Find by Purpose */}
      <ScrollReveal as="section" delay={50} className="max-w-6xl mx-auto px-4 py-12 md:py-14 bg-[#FFEAF2] [box-shadow:0_0_0_100vmax_#FFEAF2] [clip-path:inset(0_-100vmax)]">
        <div className="mb-5">
          <SunSpeechBubble>Choose by the luck you want✨</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>Find by Purpose</span>
          </h2>
          <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          <p className="mt-3 ml-9 text-sm text-ink-500">
            Wealth, love, career, health, relationships, or protection. Find the perfect stone for the luck you need most right now.
          </p>
        </div>
        <div className="grid gap-3 md:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {PURPOSE_PICKS.map((pick) => (
            <Link prefetch={false}
              key={pick.slug}
              href={`/en/blog/${pick.slug}/`}
              className={`group block rounded-2xl border ${pick.border} bg-gradient-to-br ${pick.tone} p-4 md:p-5 text-center shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300 ease-out`}
            >
              <div className="text-3xl md:text-4xl" aria-hidden="true">{pick.emoji}</div>
              <h3 className={`mt-2 font-display text-sm md:text-base font-extrabold ${pick.accent}`}>
                {pick.label}
              </h3>
              <span className="mt-1 block text-[10px] md:text-xs text-ink-500 group-hover:underline">
                View Stones →
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>

      {/* Feng Shui */}
      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#E4F5EC] [box-shadow:0_0_0_100vmax_#E4F5EC] [clip-path:inset(0_-100vmax)]">
      <PinkSparkle variant="flow" />
      <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 py-12 md:py-14">
        <div className="mb-5">
          <SunSpeechBubble>Let's align the energy flow🌬️</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>Feng Shui for Good Luck</span>
          </h2>
          <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          <p className="mt-3 ml-9 text-sm text-ink-500">
            Directions, rooms, entrances, and desks. Optimize the energy pathways in your home and workspace.
          </p>
        </div>
        <div className="grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FENGSHUI_PICKS.map((pick) => (
            <Link prefetch={false}
              key={pick.slug}
              href={`/en/blog/${pick.slug}/`}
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
                Read
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>
      </div>

      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#FFD6E4] [box-shadow:0_0_0_100vmax_#FFD6E4] [clip-path:inset(0_-100vmax)]">
      <PinkSparkle />
      <PositiveBanner tone="peach" message="Thankful for today!" />

      {/* Latest posts + sidebar popular */}
      <ScrollReveal as="section" delay={100} className="cv-section-lg max-w-6xl mx-auto px-4 py-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <div className="mb-5">
            <SunSpeechBubble>A little luck boost for today, if you like✨</SunSpeechBubble>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
            <div className="w-full sm:w-auto">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-900 flex items-center gap-3">
                <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
                <span>Good-Luck Reads for Today</span>
              </h2>
              <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
            </div>
            <Link prefetch={false} href="/en/blog/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 text-white font-bold text-sm shadow-[0_4px_14px_rgba(245,158,11,0.35)] hover:bg-amber-600 hover:shadow-[0_8px_22px_rgba(245,158,11,0.45)] transition-all shrink-0 mb-1">
              View all articles
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          {latest.length === 0 ? (
            <p className="text-ink-500 text-sm">Articles are being prepared.</p>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                {latest.map((p) => (
                  <PostCard locale="en" key={p.slug} post={p} />
                ))}
              </div>
              <div className="mt-8 text-center">
                <Link prefetch={false}
                  href="/en/blog/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 text-white font-bold text-sm shadow-[0_4px_14px_rgba(245,158,11,0.35)] hover:bg-amber-600 hover:shadow-[0_8px_22px_rgba(245,158,11,0.45)] transition-all"
                >
                  View all articles
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </>
          )}
        </div>
        <div className="space-y-6">
          <PopularPosts limit={5} locale="en" />
        </div>
      </ScrollReveal>
      </div>

      {/* Seasonal Feature */}
      <WinterBand>
      <ScrollReveal as="section" className="cv-section max-w-6xl mx-auto px-4 py-12 md:py-14">
        <Link prefetch={false}
          href="/en/blog/winter-stones/"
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
                Perfect Crystals for Winter
              </h3>
              <p className="mt-3 text-sm md:text-base text-ink-700 leading-relaxed">
                Crisp air, quiet nights, and New Year wishes. These serene, clear-toned stones gently keep you company through the winter season.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-indigo-700 group-hover:underline">
                Read Winter Feature
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>
      </ScrollReveal>
      </WinterBand>

      {/* Gift Guide */}
      <div className="relative isolate flow-root [&>*:not(.pink-sparkle)]:relative [&>*:not(.pink-sparkle)]:z-[1] bg-[#FFD9E6] [box-shadow:0_0_0_100vmax_#FFD9E6] [clip-path:inset(0_-100vmax)]">
      <PinkSparkle variant="gift" />
      <ScrollReveal as="section" className="cv-section max-w-6xl mx-auto px-4 py-12 md:py-14">
        <div className="mb-5">
          <SunSpeechBubble>Gifts for your loved ones🎁</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>Gift Guide</span>
          </h2>
          <span aria-hidden="true" className="heading-rule mt-3 ml-9" />
          <p className="mt-3 ml-9 text-sm text-ink-500">
            Birthdays, Christmas, anniversaries. How to choose stones that truly convey your feelings.
          </p>
        </div>
        <div className="grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GIFT_PICKS.map((pick) => (
            <Link prefetch={false}
              key={pick.slug}
              href={`/en/blog/${pick.slug}/`}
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
                Read
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>
      </div>

      <PositiveBanner
        tone="cream"
        message="Everything will be alright!"
        mascotSrc="/images/mascot-sun-good.png"
      />

      {/* YouTube channel intro */}
      <ScrollReveal as="section" delay={100} className="cv-section max-w-6xl mx-auto px-4 py-16">
        <div className="mb-5">
          <SunSpeechBubble>Drop by for a bit!</SunSpeechBubble>
        </div>
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-900 flex items-center gap-3">
            <SunOrnament className="w-6 h-6 text-amber-500 shrink-0" />
            <span>Check This Out</span>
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
                Recommended YouTube Channels for Good Luck
              </h3>
              <p className="mt-3 text-sm md:text-base text-ink-700 leading-relaxed">
                Shrines, power spots, fortune-telling, and crystals. There are atmospheres and passions you can only truly grasp through video. Here are 4 channels carefully selected by Lucky Sun Shine that are genuinely worth watching.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-amber-700 group-hover:underline">
                View Recommended Channels
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>
      </ScrollReveal>

      <PositiveBanner
        tone="gold"
        message="Enjoy life!"
        mascotSrc="/images/mascot-sun-cheer.png"
      />
    </>
  );
}