import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';
import SpotShine from '@/components/SpotShine';
import RotatingSpeechBubble from './RotatingSpeechBubble';

// 「まず行きたい！パワースポット TOP5」の多言語版（en / zh-tw / th）。
// 日本語トップ(app/page.jsx)と同じ並び・同じ水彩サムネ。リンクは各言語版の記事へ。
const SPOTS = [
  { slug: 'tokyo-daijingu', img: 'spot-tokyo-daijingu' },
  { slug: 'izumo-taisha', img: 'spot-izumo-taisha' },
  { slug: 'ise-jingu-power-spot', img: 'spot-ise-jingu' },
  { slug: 'meiji-jingu', img: 'spot-meiji-jingu' },
  { slug: 'itsukushima-jinja', img: 'spot-itsukushima' },
  { slug: 'kasuga-taisha', img: 'spot-kasuga-taisha' },
  { slug: 'enoshima-jinja', img: 'spot-enoshima' },
];
const BADGE = ['🥇', '🥈', '🥉', '🏅', '🏅', '🏅', '🏅'];
const RANK_STYLES = [
  { box: 'border-yellow-400 hover:border-yellow-600 from-yellow-100 via-yellow-50 to-white', text: 'text-yellow-800', hover: 'group-hover:text-yellow-800', img: 'border-yellow-200' },
  { box: 'border-red-400 hover:border-red-600 from-red-100 via-red-50 to-white', text: 'text-red-800', hover: 'group-hover:text-red-800', img: 'border-red-200' },
  { box: 'border-sky-400 hover:border-sky-600 from-sky-100 via-sky-50 to-white', text: 'text-sky-800', hover: 'group-hover:text-sky-800', img: 'border-sky-200' },
  { box: 'border-violet-400 hover:border-violet-600 from-violet-100 via-violet-50 to-white', text: 'text-violet-800', hover: 'group-hover:text-violet-800', img: 'border-violet-200' },
  { box: 'border-lime-400 hover:border-lime-600 from-lime-100 via-lime-50 to-white', text: 'text-lime-800', hover: 'group-hover:text-lime-800', img: 'border-lime-200' },
  { box: 'border-orange-400 hover:border-orange-600 from-orange-100 via-orange-50 to-white', text: 'text-orange-800', hover: 'group-hover:text-orange-800', img: 'border-orange-200' },
  { box: 'border-teal-400 hover:border-teal-600 from-teal-100 via-teal-50 to-white', text: 'text-teal-800', hover: 'group-hover:text-teal-800', img: 'border-teal-200' },
];
// 右側のハブタイル（日本語トップと同じ色）。記事が無い言語では hubLabels に無いものを自動で省く。
const HUBS = [
  { slug: 'shrine-kinun-guide', g: 0, box: 'border-orange-400 hover:border-orange-600', bar: 'bg-orange-100 group-hover:bg-orange-200 text-orange-900' },
  { slug: 'shrine-enmusubi-guide', g: 0, box: 'border-pink-400 hover:border-pink-600', bar: 'bg-pink-100 group-hover:bg-pink-200 text-pink-900' },
  { slug: 'shrine-gakugyo-guide', g: 0, box: 'border-purple-400 hover:border-purple-600', bar: 'bg-purple-100 group-hover:bg-purple-200 text-purple-900' },
  { slug: 'shrine-kenko-guide', g: 0, box: 'border-green-400 hover:border-green-600', bar: 'bg-green-100 group-hover:bg-green-200 text-green-900' },
  { slug: 'shrine-milestone-guide', g: 0, box: 'border-rose-400 hover:border-rose-600', bar: 'bg-rose-100 group-hover:bg-rose-200 text-rose-900' },
  { slug: 'shrine-shigoto-guide', g: 0, box: 'border-blue-400 hover:border-blue-600', bar: 'bg-blue-100 group-hover:bg-blue-200 text-blue-900' },
  { slug: 'shrine-anime-guide', g: 0, box: 'border-sky-300 hover:border-sky-500', bar: 'bg-sky-100 group-hover:bg-sky-200 text-sky-900' },
  { slug: 'shrine-tohoku-hokkaido-guide', g: 1, box: 'border-cyan-500 hover:border-cyan-700', bar: 'bg-cyan-100 group-hover:bg-cyan-200 text-cyan-900' },
  { slug: 'shrine-kanto-guide', g: 1, box: 'border-violet-500 hover:border-violet-700', bar: 'bg-violet-100 group-hover:bg-violet-200 text-violet-900' },
  { slug: 'shrine-chubu-guide', g: 1, box: 'border-emerald-400 hover:border-emerald-600', bar: 'bg-emerald-100 group-hover:bg-emerald-200 text-emerald-900' },
  { slug: 'shrine-kansai-guide', g: 1, box: 'border-red-500 hover:border-red-700', bar: 'bg-red-100 group-hover:bg-red-200 text-red-900' },
  { slug: 'shrine-chugoku-shikoku-guide', g: 1, box: 'border-fuchsia-500 hover:border-fuchsia-700', bar: 'bg-fuchsia-100 group-hover:bg-fuchsia-200 text-fuchsia-900' },
  { slug: 'shrine-kyushu-guide', g: 1, box: 'border-yellow-500 hover:border-yellow-700', bar: 'bg-yellow-200 group-hover:bg-yellow-300 text-yellow-900' },
];
const GROUP_STYLES = [
  { box: 'border-orange-300 bg-orange-50/70', chip: 'bg-orange-500' },
  { box: 'border-sky-300 bg-sky-50/70', chip: 'bg-sky-600' },
];
// その言語のカード画像（-wide-<locale>.webp）がある神社まとめだけを出す。画像が無い言語では自動で省く。
function hasCard(slug, locale) {
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', 'images', 'cards', `${slug}-wide-${locale}.webp`));
  } catch {
    return false;
  }
}

const T = {
  en: {
    prefix: '/en',
    heading: '⛩️ Have You Decided Where to Go This New Year?',
    sub: 'For days you want love luck or a calmer mind. Recommended shrines, picked for you.',
    more: 'See more power spots →',
    groupTitles: [{ title: '🎯 Choose by Purpose', sub: 'Find shrines by your wish or theme' }, { title: '🗾 Choose by Area', sub: 'From north to south, pick a region' }],
    hubLabels: { 'shrine-kinun-guide': '💰 Money Luck', 'shrine-enmusubi-guide': '💕 Love & Bonds', 'shrine-gakugyo-guide': '📚 Study & Exams', 'shrine-kenko-guide': '🍑 Health & Protection', 'shrine-milestone-guide': '🌅 Life Milestones', 'shrine-shigoto-guide': '🏹 Career & Success', 'shrine-anime-guide': '🎬 Anime Pilgrimage', 'shrine-tohoku-hokkaido-guide': '❄️ Tohoku & Hokkaido', 'shrine-kanto-guide': '🗼 Kanto', 'shrine-chubu-guide': '🏔️ Chubu', 'shrine-kansai-guide': '🏯 Kansai', 'shrine-chugoku-shikoku-guide': '🌊 Chugoku & Shikoku', 'shrine-kyushu-guide': '🌺 Kyushu & Okinawa' },
    rank: (n) => `#${n}`,
    alt: (name) => `Watercolor illustration of ${name}`,
    spots: [
      { name: 'Tokyo Daijingu', hook: 'Famous for matchmaking, right in central Tokyo' },
      { name: 'Izumo Taisha', hook: 'Japan’s sacred land of love and good relationships' },
      { name: 'Ise Jingu', hook: 'The spiritual heart of Japan. Worth a visit at least once' },
      { name: 'Meiji Jingu', hook: 'A forest in the city to settle your mind' },
      { name: 'Itsukushima Shrine', hook: 'Three goddesses and the famous floating torii' },
      { name: 'Kasuga Taisha', hook: 'World Heritage shrine with vermilion corridors and 3,000 lanterns' },
      { name: 'Enoshima Shrine', hook: 'An island shrine for money luck and good relationships' },
    ],
    bubbles: [
      'There’s a shrine waiting to meet you✨',
      'One small step today can bring good luck⛩️',
      'Just visiting a shrine can make your heart feel lighter✨',
      'Wanting to go somewhere is already a lovely sign⛩️',
      'The shrine that caught your eye is today’s right answer⛩️',
    ],
  },
  'zh-tw': {
    prefix: '/zh-tw',
    heading: '⛩️ 新年要去哪裡，決定好了嗎？',
    sub: '想求好姻緣、想讓心安定下來的日子，為你精選了推薦的神社。',
    more: '看更多能量景點 →',
    groupTitles: [{ title: '🎯 依願望挑選', sub: '用心願與主題找神社' }, { title: '🗾 依地區挑選', sub: '由北到南，找想去的地方' }],
    hubLabels: { 'shrine-kinun-guide': '💰 財運', 'shrine-enmusubi-guide': '💕 結緣', 'shrine-gakugyo-guide': '📚 學業', 'shrine-kenko-guide': '🍑 健康・消災解厄', 'shrine-milestone-guide': '🌅 人生轉捩點', 'shrine-shigoto-guide': '🏹 事業運・升遷', 'shrine-anime-guide': '🎬 動漫聖地', 'shrine-tohoku-hokkaido-guide': '❄️ 東北・北海道', 'shrine-kanto-guide': '🗼 關東', 'shrine-chubu-guide': '🏔️ 中部', 'shrine-kansai-guide': '🏯 關西', 'shrine-chugoku-shikoku-guide': '🌊 中國・四國', 'shrine-kyushu-guide': '🌺 九州・沖繩' },
    rank: (n) => `第${n}名`,
    alt: (name) => `${name}的水彩插畫`,
    spots: [
      { name: '東京大神宮', hook: '以結緣聞名，就在東京都心的神社' },
      { name: '出雲大社', hook: '公認的結緣聖地' },
      { name: '伊勢神宮', hook: '日本人的心靈故鄉，一生至少去一次' },
      { name: '明治神宮', hook: '在都會的森林裡，讓心安定下來' },
      { name: '嚴島神社', hook: '供奉三女神，海上大鳥居最受歡迎' },
      { name: '春日大社', hook: '朱紅迴廊與3000座燈籠並列的世界遺產' },
      { name: '江島神社', hook: '座落在海上島嶼，祈求財運與結緣的神社' },
    ],
    bubbles: [
      '一定有一間神社，正在等你✨',
      '今天踏出的一步，會帶來好運⛩️',
      '光是走進神社，心就會輕盈起來✨',
      '有想去的地方，本身就很美好⛩️',
      '讓你在意的那間神社，就是今天的答案⛩️',
    ],
  },
  th: {
    prefix: '/th',
    heading: '⛩️ ปีใหม่นี้ ตัดสินใจหรือยังว่าจะไปที่ไหน?',
    sub: 'ในวันที่อยากได้ความรัก หรืออยากให้ใจสงบ เราคัดศาลเจ้าแนะนำมาให้',
    more: 'ดูพาวเวอร์สปอตเพิ่มเติม →',
    groupTitles: [{ title: '🎯 เลือกตามความตั้งใจ', sub: 'หาศาลเจ้าตามความปรารถนาและหัวข้อ' }, { title: '🗾 เลือกตามพื้นที่', sub: 'จากเหนือลงใต้ เลือกภูมิภาคที่อยากไป' }],
    hubLabels: { 'shrine-kinun-guide': '💰 เงินทอง', 'shrine-enmusubi-guide': '💕 เนื้อคู่', 'shrine-gakugyo-guide': '📚 การเรียน', 'shrine-kenko-guide': '🍑 สุขภาพ・แก้เคราะห์', 'shrine-milestone-guide': '🌅 จุดเปลี่ยนชีวิต', 'shrine-shigoto-guide': '🏹 การงาน・ความก้าวหน้า', 'shrine-anime-guide': '🎬 สถานที่ในอนิเมะ', 'shrine-tohoku-hokkaido-guide': '❄️ โทโฮคุ・ฮอกไกโด', 'shrine-kanto-guide': '🗼 คันโต', 'shrine-chubu-guide': '🏔️ ชูบุ', 'shrine-kansai-guide': '🏯 คันไซ', 'shrine-chugoku-shikoku-guide': '🌊 ชูโงกุ・ชิโกกุ', 'shrine-kyushu-guide': '🌺 คิวชู・โอกินาว่า' },
    rank: (n) => `อันดับ ${n}`,
    alt: (name) => `ภาพสีน้ำของ${name}`,
    spots: [
      { name: 'ศาลเจ้าโตเกียวไดจิงกู', hook: 'ขึ้นชื่อเรื่องเนื้อคู่ ใจกลางโตเกียว' },
      { name: 'อิซุโมะไทฉะ', hook: 'แดนศักดิ์สิทธิ์แห่งความรักและสายสัมพันธ์' },
      { name: 'อิเสะจิงกู', hook: 'บ้านเกิดทางใจของคนญี่ปุ่น ควรไปสักครั้ง' },
      { name: 'ศาลเจ้าเมจิ', hook: 'ป่าใจกลางเมือง ช่วยให้ใจสงบ' },
      { name: 'ศาลเจ้าอิสึคุชิมะ', hook: 'เทพธิดาสามองค์ และเสาโทริลอยน้ำที่ใครๆ ก็รัก' },
      { name: 'คาสุกะไทฉะ', hook: 'มรดกโลก ทางเดินสีแดงชาดและโคมไฟ 3,000 ดวง' },
      { name: 'ศาลเจ้าเอโนชิมะ', hook: 'ศาลเจ้าบนเกาะ ขอพรเรื่องเงินทองและเนื้อคู่' },
    ],
    bubbles: [
      'ต้องมีศาลเจ้าที่รอเจอเธออยู่แน่ๆ เลย✨',
      'ก้าวเล็กๆ ของวันนี้ นำโชคดีมาให้นะ⛩️',
      'แค่ไปศาลเจ้า ใจก็เบาสบายขึ้นได้นะ✨',
      'การมีที่ที่อยากไป ก็เป็นเรื่องน่ารักแล้ว⛩️',
      'ศาลเจ้าที่เธอสนใจ คือคำตอบของวันนี้เลย⛩️',
    ],
  },
};

export default function SpotTop5({ locale }) {
  const t = T[locale];
  const hubs = HUBS.filter((h) => t.hubLabels[h.slug] && hasCard(h.slug, locale));
  const groups = [0, 1]
    .map((gi) => ({ gi, items: hubs.filter((h) => h.g === gi) }))
    .filter((g) => g.items.length > 0);
  return (
    <div className="relative isolate [&>*:not(.spot-shine)]:relative [&>*:not(.spot-shine)]:z-[1] bg-[radial-gradient(ellipse_80%_75%_at_50%_45%,#fffdf0_0%,#fff3bf_30%,#ffe5a8_60%,#ffd58a_100%)] [box-shadow:0_0_0_100vmax_#FFD58A] [clip-path:inset(0_-100vmax)]">
    <SpotShine />
    <ScrollReveal as="section" className="max-w-6xl mx-auto px-4 -mt-10 pt-[26px] pb-0">
      <div className="flex justify-center mb-3">
        <RotatingSpeechBubble messages={t.bubbles} />
      </div>
      <div className="text-center mb-8 md:mb-[50px]">
        <h2 className="mt-1 font-display text-2xl md:text-3xl font-extrabold text-ink-900">{t.heading}</h2>
        <p className="mt-2 text-sm md:text-base text-ink-700">{t.sub}</p>
      </div>
      <div className="grid gap-6 lg:gap-8">
        <ol className="grid gap-3 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4 lg:gap-x-6">
          {SPOTS.map((spot, i) => {
            const st = RANK_STYLES[i];
            return (
              <li key={spot.slug}>
                <Link prefetch={false} href={`${t.prefix}/blog/${spot.slug}/`} className={`group flex items-center gap-4 rounded-2xl border-2 bg-gradient-to-br ${st.box} px-4 py-3 md:px-5 md:py-3.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300`}>
                  <span className="text-3xl md:text-4xl shrink-0 w-9 md:w-10 text-center drop-shadow-sm" aria-hidden="true">{BADGE[i]}</span>
                  <img
                    src={`/images/ranking/${spot.img}.webp`}
                    alt={t.alt(t.spots[i].name)}
                    width="320"
                    height="320"
                    loading="lazy"
                    decoding="async"
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover shrink-0 border ${st.img}`}
                  />
                  <div className="min-w-0">
                    <div className={`text-xs md:text-sm font-extrabold ${st.text}`}>{t.rank(i + 1)}</div>
                    <h3 className={`font-display text-lg md:text-2xl font-extrabold text-ink-900 leading-snug ${st.hover} transition-colors`}>{t.spots[i].name}</h3>
                    <p className="text-xs md:text-base text-ink-700 leading-snug">{t.spots[i].hook}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
        {groups.length > 0 && (
          <div className="grid gap-4 lg:gap-6">
            {groups.map(({ gi, items }) => (
              <section key={gi} className={`rounded-3xl border-2 p-3 md:p-4 ${GROUP_STYLES[gi].box}`}>
                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className={`rounded-full px-4 py-1 text-sm md:text-base font-extrabold text-white ${GROUP_STYLES[gi].chip}`}>{t.groupTitles[gi].title}</h3>
                  <p className="text-xs md:text-sm text-ink-700">{t.groupTitles[gi].sub}</p>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
                  {items.map((h, hi, arr) => (
                    <Link prefetch={false} key={h.slug} href={`${t.prefix}/blog/${h.slug}/`} className={`group flex flex-col overflow-hidden rounded-2xl border-[3px] bg-white ${h.box} shadow-sm hover:shadow-md transition-all duration-300${arr.length % 2 === 1 && hi === arr.length - 1 ? ' col-span-2 justify-self-center w-[calc(50%-0.375rem)] lg:col-span-1 lg:col-start-2 lg:w-auto lg:justify-self-stretch' : ''}`}>
                      <img
                        src={`/images/cards/${h.slug}-wide-${locale}.webp`}
                        alt={t.hubLabels[h.slug].replace(/^\S+\s/, '')}
                        width="1290"
                        height="600"
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[1290/600] object-cover"
                      />
                      <span className={`flex-1 flex items-center justify-center px-2 py-2 text-sm font-extrabold transition-colors ${h.bar}`}>
                        {t.hubLabels[h.slug]} <span aria-hidden="true" className="ml-1">→</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
      <div className="mt-12 pb-14 text-center">
        <Link prefetch={false} href={`${t.prefix}/category/powerspots/`} className="inline-flex items-center gap-2 rounded-full bg-white border-[3px] border-[#E0A82E] px-8 md:px-10 py-3 md:py-3.5 text-base md:text-lg font-extrabold text-[#5a3a00] shadow-[0_6px_16px_rgba(180,120,0,0.25)] hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(180,120,0,0.3)] transition-all">
          {t.more}
        </Link>
      </div>
    </ScrollReveal>
    </div>
  );
}
