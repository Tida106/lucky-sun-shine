import Link from 'next/link';

// パワーストーン一覧の上部に置く「叶えたい運から探す」ミニ版(ホームの「目的から探す」の縮小版)。
const PICKS = [
  { slug: 'purpose-money-stones',      label: '金運',   emoji: '💰', cls: 'bg-amber-50 border-amber-200 text-amber-800' },
  { slug: 'purpose-love-stones',       label: '恋愛運', emoji: '💗', cls: 'bg-rose-50 border-rose-200 text-rose-700' },
  { slug: 'purpose-work-stones',       label: '仕事運', emoji: '💼', cls: 'bg-sky-50 border-sky-200 text-sky-800' },
  { slug: 'purpose-health-stones',     label: '健康運', emoji: '🌿', cls: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
  { slug: 'purpose-relation-stones',   label: '対人運', emoji: '🤝', cls: 'bg-orange-50 border-orange-200 text-orange-800' },
  { slug: 'purpose-protection-stones', label: '厄除け', emoji: '🛡️', cls: 'bg-violet-50 border-violet-200 text-violet-800' },
];

export default function PurposeMiniNav() {
  return (
    <div className="mb-8 rounded-2xl bg-[#E8F3FB] p-4 sm:p-5">
      <h2 className="font-display text-base font-bold text-ink-900">叶えたい運から探す</h2>
      <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
        {PICKS.map((p) => (
          <Link prefetch={false}
            key={p.slug}
            href={`/blog/${p.slug}/`}
            className={`rounded-xl border ${p.cls} px-2 py-2.5 text-center text-xs sm:text-sm font-bold hover:-translate-y-0.5 hover:shadow-sm transition`}
          >
            <span className="block text-xl" aria-hidden="true">{p.emoji}</span>
            {p.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
