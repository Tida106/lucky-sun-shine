// 月の満ち欠けの天文計算（Meeus "Astronomical Algorithms" 第49章の新月・満月の式）。
// 外部APIなし。静的書き出しのサイトでも、閲覧した日の月をクライアント側で計算できる。

const SYNODIC = 29.530588861;
const rad = (d) => (d * Math.PI) / 180;
const sin = (d) => Math.sin(rad(d));

// phase: 0 = 新月, 0.5 = 満月。k = 整数(新月) / 整数+0.5(満月)。戻り値は UNIX ミリ秒(UT)。
function phaseTime(k) {
  const T = k / 1236.85;
  let jde =
    2451550.09766 + 29.530588861 * k + 0.00015437 * T * T - 0.00000015 * T ** 3 + 0.00000000073 * T ** 4;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M = 2.5534 + 29.1053567 * k - 0.0000014 * T * T - 0.00000011 * T ** 3;
  const Mp = 201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T ** 3 - 0.000000058 * T ** 4;
  const F = 160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T ** 3 + 0.000000011 * T ** 4;
  const Om = 124.7746 - 1.56375588 * k + 0.0020672 * T * T + 0.00000215 * T ** 3;
  const full = Math.abs(k - Math.round(k)) > 0.25;
  const c = full
    ? [-0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209]
    : [-0.4072, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208];
  jde +=
    c[0] * sin(Mp) +
    c[1] * E * sin(M) +
    c[2] * sin(2 * Mp) +
    c[3] * sin(2 * F) +
    c[4] * E * sin(Mp - M) +
    c[5] * E * sin(Mp + M) +
    c[6] * E * E * sin(2 * M) -
    0.00111 * sin(Mp - 2 * F) -
    0.00057 * sin(Mp + 2 * F) +
    0.00056 * E * sin(2 * Mp + M) -
    0.00042 * sin(3 * Mp) +
    0.00042 * E * sin(M + 2 * F) +
    0.00038 * E * sin(M - 2 * F) -
    0.00024 * E * sin(2 * Mp - M) -
    0.00017 * sin(Om) -
    0.00007 * sin(Mp + 2 * M) +
    0.00004 * sin(2 * Mp - 2 * F) +
    0.00004 * sin(3 * M) +
    0.00003 * sin(Mp + M - 2 * F) +
    0.00003 * sin(2 * Mp + 2 * F) -
    0.00003 * sin(Mp + M + 2 * F) +
    0.00003 * sin(Mp - M + 2 * F) -
    0.00002 * sin(Mp - M - 2 * F) -
    0.00002 * sin(3 * Mp + M) +
    0.00002 * sin(4 * Mp);
  const A = [
    [299.77 + 0.107408 * k - 0.009173 * T * T, 0.000325],
    [251.88 + 0.016321 * k, 0.000165],
    [251.83 + 26.651886 * k, 0.000164],
    [349.42 + 36.412478 * k, 0.000126],
    [84.66 + 18.206239 * k, 0.00011],
    [141.74 + 53.303771 * k, 0.000062],
    [207.14 + 2.453732 * k, 0.00006],
    [154.84 + 7.30686 * k, 0.000056],
    [34.52 + 27.261239 * k, 0.000047],
    [207.19 + 0.121824 * k, 0.000042],
    [291.34 + 1.844379 * k, 0.00004],
    [161.72 + 24.198154 * k, 0.000037],
    [239.56 + 25.513099 * k, 0.000035],
    [331.55 + 3.592518 * k, 0.000023],
  ];
  for (const [a, w] of A) jde += w * sin(a);
  const deltaT = 69; // 秒（2026〜2028年ごろの概算）
  return Math.round(((jde - 2440587.5) * 86400 - deltaT) * 1000);
}

// 指定時刻より前後の新月・満月を並べる
export function moonEvents(ms, fromBefore = 2, count = 12) {
  const k0 = Math.floor(((ms / 86400000 + 2440587.5 - 2451550.09766) / SYNODIC)) - fromBefore;
  const out = [];
  for (let i = 0; i < count; i++) {
    const k = k0 + i;
    out.push({ type: 'new', t: phaseTime(k) });
    out.push({ type: 'full', t: phaseTime(k + 0.5) });
  }
  return out.sort((a, b) => a.t - b.t);
}

// 2026〜2028年のスーパームーン（満月の日本時間の日付）。
// 出典: bestcalendar.jp / surf-life.blue（国立天文台の公表値と照合とされるもの）
export const SUPERMOON_JST = [
  '2026-11-24', '2026-12-24', '2027-01-22', '2027-02-21',
  '2028-01-12', '2028-02-11', '2028-03-11', '2028-04-09',
];
const jstDate = (t) => new Date(t + 9 * 3600000).toISOString().slice(0, 10);
export const isSupermoon = (fullTime) => SUPERMOON_JST.includes(jstDate(fullTime));

export function moonState(ms) {
  const ev = moonEvents(ms);
  const prevNew = [...ev].reverse().find((e) => e.type === 'new' && e.t <= ms);
  const nextNew = ev.find((e) => e.type === 'new' && e.t > ms);
  const prevFull = [...ev].reverse().find((e) => e.type === 'full' && e.t <= ms);
  const nextFull = ev.find((e) => e.type === 'full' && e.t > ms);
  const nextSuper = moonEvents(ms, 0, 40).find((e) => e.type === 'full' && e.t > ms && isSupermoon(e.t));
  const age = (ms - prevNew.t) / 86400000; // 月齢（新月からの日数）
  const frac = (1 - Math.cos((2 * Math.PI * age) / SYNODIC)) / 2; // 輝面比
  const waxing = age < SYNODIC / 2;
  const sinceFull = prevFull ? (ms - prevFull.t) / 86400000 : 99;
  const toFull = nextFull ? (nextFull.t - ms) / 86400000 : 99;
  const nearFull = Math.min(sinceFull, toFull) < 0.5;
  const superNow = nearFull && isSupermoon(sinceFull < toFull ? prevFull.t : nextFull.t);
  return { age, frac, waxing, nearFull, sinceFull, nextNew, nextFull, nextSuper, superNow };
}

// 日本語の月の呼び名（月齢ベース。満月の前後12時間は「満月」）
export function phaseKey(s) {
  const a = s.age;
  if (s.nearFull) return 'full';
  if (a < 1) return 'new';
  if (s.sinceFull >= 0.5 && s.sinceFull < 1.5) return 'izayoi';
  if (a < 6.5) return 'waxCres';
  if (a < 8.5) return 'firstQ';
  if (a < 13.5) return 'waxGib';
  if (a < 14.77) return 'waxGib';
  if (a < 21.5) return 'waneGib';
  if (a < 23.5) return 'lastQ';
  if (a < 28.5) return 'waneCres';
  return 'new';
}
