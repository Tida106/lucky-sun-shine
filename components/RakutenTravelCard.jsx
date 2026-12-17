import data from "@/data/rakuten-travel.json";

// 楽天トラベル(日本語の神社・パワースポット記事専用)。
// data/rakuten-travel.json に載っている記事だけに表示する。金額は載せない。
export default function RakutenTravelCard({ slug }) {
  const item = data.posts?.[slug];
  if (!item) return null;
  return (
    <section className="mt-10 p-5 md:p-6 bg-amber-50 rounded-2xl border border-amber-100">
      <div className="flex items-center gap-3">
        <img src="/images/mascot-sun-good.png" alt="" width="56" height="56" className="w-14 h-14 rounded-full bg-white p-1" loading="lazy" decoding="async" />
        <div>
          <h2 className="text-base md:text-lg font-bold text-ink-900">参拝とあわせて、宿もチェック</h2>
          <p className="text-xs md:text-sm text-ink-700 mt-1">{item.place}の周辺で、泊まれる宿を探せます。</p>
        </div>
      </div>
      <a
        href={item.url}
        target="_blank"
        rel="sponsored noopener"
        className="mt-4 flex items-center justify-between gap-3 bg-white border border-amber-200 rounded-lg px-4 py-3 text-sm text-ink-900 hover:bg-amber-100 transition-colors"
      >
        <span>楽天トラベルで{item.area}の宿を見る</span>
        <span aria-hidden="true">↗</span>
      </a>
      <p className="mt-3 text-[11px] text-ink-500">PR：広告を含みます。リンクは新しいタブで開きます。</p>
    </section>
  );
}
