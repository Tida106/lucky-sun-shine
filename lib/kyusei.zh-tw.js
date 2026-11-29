// 九星氣學頁面的繁體中文內容。
//
// 計算邏輯(honmeiseiNumber、yearChart、favorableDirections 與五行相剋/相生關係)
// 全部沿用 lib/kyusei.js,本檔案只提供繁體中文的顯示文字,
// 因此相性與吉方位的邏輯不會重複實作。
import { STARS, DIRECTIONS } from './kyusei';

export const DIRECTION_LABEL_ZH = {
  N: '北',
  NE: '東北',
  E: '東',
  SE: '東南',
  S: '南',
  SW: '西南',
  W: '西',
  NW: '西北',
};

const CONTENT_ZH = {
  1: {
    name: '一白水星',
    reading: 'いっぱくすいせい',
    element: '水',
    colorLabel: '白色——清澈純淨的白',
    personality:
      '個性柔軟、適應力強，能安靜地融入任何環境。外表看起來沉穩，內心卻有深厚的思考力與韌性。你是很棒的傾聽者，容易察覺他人的心情，因此很快就能得到別人的信任。即使身處不斷變化的情況，也能像水一樣順著流向找到出路，圓融地調整自己。',
    stones: [
      { slug: 'clear-quartz', title: '白水晶' },
      { slug: 'aquamarine', title: '海藍寶' },
      { slug: 'moonstone', title: '月光石' },
    ],
  },
  2: {
    name: '二黑土星',
    reading: 'じこくどせい',
    element: '土',
    colorLabel: '黑色——沉穩踏實的黑',
    personality:
      '勤勉而穩健，最能在幕後的輔佐角色中發光。你不追求華麗，而是真心樂於默默扮演重要的角色，幫助別人成功。你靠著點滴累積的努力慢慢建立信賴，而不是靠大張旗鼓的舉動；比起站在最前面領導，你在支持團隊時往往能發揮最好的實力。',
    stones: [
      { slug: 'obsidian', title: '黑曜石' },
      { slug: 'onyx', title: '縞瑪瑙' },
      { slug: 'morion', title: '墨晶（黑水晶）' },
    ],
  },
  3: {
    name: '三碧木星',
    reading: 'さんぺきもくせい',
    element: '木',
    colorLabel: '碧色——清新的藍綠色',
    personality:
      '好奇心旺盛、行動敏捷，一有令你興奮的點子就會立刻付諸行動。你很早就能察覺新的潮流，無論走到哪裡都能帶來輕快、充滿活力的氣氛。你天生健談，喜歡把新鮮的話題與想法分享給身邊的人。你的興趣轉變得很快，有時會在還沒完成上一件事時就跳到下一件，但正是這份靜不下來的特質，讓你不斷帶來新的能量。',
    stones: [
      { slug: 'aventurine', title: '東陵石' },
      { slug: 'malachite', title: '孔雀石' },
      { slug: 'jade', title: '翡翠' },
    ],
  },
  4: {
    name: '四綠木星',
    reading: 'しろくもくせい',
    element: '木',
    colorLabel: '綠色——清爽溫柔的綠',
    personality:
      '隨和而溫暖，自然而然就能讓人放鬆，常常成為把大家串連在一起的人。別人說你很好聊，而且光是待在那裡，就有緩和緊張氣氛的天賦。你做事的方式，往往是一邊累積善意與人脈一邊完成，而不是獨自硬撐著向前推進。',
    stones: [
      { slug: 'amazonite', title: '亞馬遜石' },
      { slug: 'chrysoprase', title: '綠玉髓' },
      { slug: 'prehnite', title: '葡萄石' },
    ],
  },
  5: {
    name: '五黃土星',
    reading: 'ごおうどせい',
    element: '土',
    colorLabel: '黃色——大地般的金黃',
    personality:
      '視野宏大、意志堅定，朝著遠大的目標持續前進，而且很有耐力。不論好壞，你對周圍的人往往有很強的影響力，不論你有沒有想要，常常會自然而然地站上領導的位置。過程中或許會有起伏，但你有力量在最後以自己的方式掌握結果。',
    stones: [
      { slug: 'citrine', title: '黃水晶' },
      { slug: 'pyrite', title: '黃鐵礦' },
      { slug: 'tigers-eye', title: '虎眼石' },
    ],
  },
  6: {
    name: '六白金星',
    reading: 'ろっぱくきんせい',
    element: '金',
    colorLabel: '白色——典雅精緻的白',
    personality:
      '有原則又真誠，對自己的承諾十分認真，會朝著設定的目標穩步努力。一旦決定了方向，就會筆直地前進，靠著持續的努力累積成果。強烈的自尊心有時會變成完美主義，但這份動力同時也推動著你的成長。也因為如此，人們常常願意把領導的責任交給你。',
    stones: [
      { slug: 'opal', title: '蛋白石' },
      { slug: 'hematite', title: '赤鐵礦' },
      { slug: 'labradorite', title: '拉長石' },
    ],
  },
  7: {
    name: '七赤金星',
    reading: 'しちせききんせい',
    element: '金',
    colorLabel: '紅色——鮮明有活力的紅',
    personality:
      '善於交際又有魅力，自然而然就能吸引人，讓整個場合充滿好的能量。你有說話的天賦，知道如何讓一個場合變得愉快。你天性樂觀，很容易建立人脈，也常常有吸引機會的本領。你的心情或許會起伏，但這份很有人味的特質，正是人們覺得你有魅力的原因之一。',
    stones: [
      { slug: 'carnelian', title: '紅玉髓' },
      { slug: 'garnet', title: '石榴石' },
      { slug: 'ruby', title: '紅寶石' },
    ],
  },
  8: {
    name: '八白土星',
    reading: 'はっぱくどせい',
    element: '土',
    colorLabel: '白色——溫暖柔和的白',
    personality:
      '有耐心又堅持，靠著長時間一點一滴累積小小的努力，朝著重大的成果前進。你有好的那種固執——既然已經走到這裡了，就不會輕易放棄。你以善於應對轉折點與重大變化聞名，一旦做出決定，就能穩穩地把事情推向更好的方向。',
    stones: [
      { slug: 'pearl', title: '珍珠' },
      { slug: 'agate', title: '瑪瑙' },
      { slug: 'smoky-quartz', title: '茶晶' },
    ],
  },
  9: {
    name: '九紫火星',
    reading: 'きゅうしかせい',
    element: '火',
    colorLabel: '紫色——高貴濃郁的紫',
    personality:
      '善於表達又觀察敏銳，擁有獨特的風格，容易吸引人們的目光。你的直覺很敏銳，會透過你的想法與表達方式吸引人。你同時擁有熱情的一面與冷靜清醒的一面，而這種反差正是你的魅力所在。在聚光燈下，或是任何受人矚目的角色中，你往往最能閃耀。',
    stones: [
      { slug: 'amethyst', title: '紫水晶' },
      { slug: 'charoite', title: '紫龍晶' },
      { slug: 'sugilite', title: '舒俱徠石' },
    ],
  },
};

export const STARS_ZH = Object.fromEntries(
  Object.entries(CONTENT_ZH).map(([key, content]) => {
    const number = Number(key);
    return [
      number,
      {
        ...content,
        number,
        compatibleNumbers: STARS[number].compatibleNumbers,
      },
    ];
  }),
);

export function getStarZh(number) {
  return STARS_ZH[number] || null;
}

export { DIRECTIONS };
