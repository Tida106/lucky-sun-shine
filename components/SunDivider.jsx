import SunOrnament from './icons/SunOrnament';

// Section break ornament — two bold gold rules with a sun glyph
// centered between them. Purely decorative.
// blend=[上の色, 下の色] を渡すと、隙間全体を横いっぱいのグラデーションで塗り、
// 上下のセクションの色の段差をなくす。
export default function SunDivider({ className = '', blend }) {
  const row = (
    <div
      aria-hidden="true"
      className={`${blend ? '' : 'my-14 md:my-16'} flex items-center justify-center gap-4 md:gap-5 ${className}`}
    >
      <span className="h-[3px] rounded-full flex-1 max-w-[110px] md:max-w-[300px] bg-gradient-to-r from-transparent to-[#E8A900]" />
      <SunOrnament className="w-9 h-9 md:w-11 md:h-11 text-[#F5B000] drop-shadow-[0_0_6px_rgba(255,205,40,0.9)]" />
      <span className="h-[3px] rounded-full flex-1 max-w-[110px] md:max-w-[300px] bg-gradient-to-l from-transparent to-[#E8A900]" />
    </div>
  );
  if (!blend) return row;
  return (
    <div className="relative py-14 md:py-16 [clip-path:inset(0_-100vmax)]">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 -left-[100vmax] -right-[100vmax]"
        style={{ background: `linear-gradient(180deg, ${blend[0]} 0%, ${blend[1]} 100%)` }}
      />
      <div className="relative">{row}</div>
    </div>
  );
}
