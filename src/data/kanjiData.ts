export type KanjiEntry = {
  character: string;
  meaning: string;
  onyomi: string[];
  kunyomi: string[];
  strokes: number;
  jlpt: string;
  examples: {
    japanese: string;
    reading: string;
    meaning: string;
  }[];
};

export const kanjiData: KanjiEntry[] = [
  {
    character: "日",
    meaning: "Sun / Day",
    onyomi: ["ニチ", "ジツ"],
    kunyomi: ["ひ", "か"],
    strokes: 4,
    jlpt: "N5",
    examples: [
      {
        japanese: "日本",
        reading: "にほん",
        meaning: "Japan",
      },
      {
        japanese: "日曜日",
        reading: "にちようび",
        meaning: "Sunday",
      },
    ],
  },
  {
    character: "水",
    meaning: "Water",
    onyomi: ["スイ"],
    kunyomi: ["みず"],
    strokes: 4,
    jlpt: "N5",
    examples: [
      {
        japanese: "水曜日",
        reading: "すいようび",
        meaning: "Wednesday",
      },
      {
        japanese: "水道",
        reading: "すいどう",
        meaning: "Water supply",
      },
    ],
  },
  {
    character: "火",
    meaning: "Fire",
    onyomi: ["カ", "カイ"],
    kunyomi: ["ひ", "ほ"],
    strokes: 4,
    jlpt: "N5",
    examples: [
      {
        japanese: "火曜日",
        reading: "かようび",
        meaning: "Tuesday",
      },
      {
        japanese: "火山",
        reading: "かざん",
        meaning: "Volcano",
      },
    ],
  },
  {
    character: "木",
    meaning: "Tree",
    onyomi: ["モク", "ボク"],
    kunyomi: ["き", "こ"],
    strokes: 4,
    jlpt: "N5",
    examples: [
      {
        japanese: "木曜日",
        reading: "もくようび",
        meaning: "Thursday",
      },
      {
        japanese: "木",
        reading: "き",
        meaning: "Tree / wood",
      },
    ],
  },
  {
    character: "金",
    meaning: "Gold",
    onyomi: ["キン", "コン"],
    kunyomi: ["かね", "おと"],
    strokes: 8,
    jlpt: "N5",
    examples: [
      {
        japanese: "金曜日",
        reading: "きんようび",
        meaning: "Friday",
      },
      {
        japanese: "金",
        reading: "きん",
        meaning: "Money / gold",
      },
    ],
  },
  {
    character: "土",
    meaning: "Earth",
    onyomi: ["ド", "ト"],
    kunyomi: ["つち"],
    strokes: 3,
    jlpt: "N5",
    examples: [
      {
        japanese: "土曜日",
        reading: "どようび",
        meaning: "Saturday",
      },
      {
        japanese: "土地",
        reading: "つち",
        meaning: "Land / soil",
      },
    ],
  },

  {
    character: "月",
    meaning: "Moon / Month",
    onyomi: ["ゲツ", "ガツ"],
    kunyomi: ["つき"],
    strokes: 4,
    jlpt: "N5",
    examples: [
      { japanese: "月曜日", reading: "げつようび", meaning: "Monday" },
      { japanese: "月", reading: "つき", meaning: "Moon" },
    ],
  },
  {
    character: "山",
    meaning: "Mountain",
    onyomi: ["サン"],
    kunyomi: ["やま"],
    strokes: 3,
    jlpt: "N5",
    examples: [
      { japanese: "山", reading: "やま", meaning: "Mountain" },
      { japanese: "火山", reading: "かざん", meaning: "Volcano" },
    ],
  },
  {
    character: "川",
    meaning: "River",
    onyomi: ["セン"],
    kunyomi: ["かわ"],
    strokes: 3,
    jlpt: "N5",
    examples: [
      { japanese: "川", reading: "かわ", meaning: "River" },
      { japanese: "小川", reading: "おがわ", meaning: "Stream" },
    ],
  },
  {
    character: "田",
    meaning: "Rice field",
    onyomi: ["デン"],
    kunyomi: ["た"],
    strokes: 5,
    jlpt: "N5",
    examples: [
      { japanese: "田んぼ", reading: "たんぼ", meaning: "Rice field" },
      { japanese: "田中", reading: "たなか", meaning: "Tanaka (surname)" },
    ],
  },
  {
    character: "人",
    meaning: "Person",
    onyomi: ["ジン", "ニン"],
    kunyomi: ["ひと"],
    strokes: 2,
    jlpt: "N5",
    examples: [
      { japanese: "人", reading: "ひと", meaning: "Person" },
      { japanese: "日本人", reading: "にほんじん", meaning: "Japanese person" },
    ],
  },
  {
    character: "口",
    meaning: "Mouth",
    onyomi: ["コウ", "ク"],
    kunyomi: ["くち"],
    strokes: 3,
    jlpt: "N5",
    examples: [
      { japanese: "口", reading: "くち", meaning: "Mouth" },
      { japanese: "入口", reading: "いりぐち", meaning: "Entrance" },
    ],
  },
  {
    character: "目",
    meaning: "Eye",
    onyomi: ["モク", "ボク"],
    kunyomi: ["め"],
    strokes: 5,
    jlpt: "N5",
    examples: [
      { japanese: "目", reading: "め", meaning: "Eye" },
      { japanese: "目的", reading: "もくてき", meaning: "Purpose" },
    ],
  },
  {
    character: "耳",
    meaning: "Ear",
    onyomi: ["ジ"],
    kunyomi: ["みみ"],
    strokes: 6,
    jlpt: "N5",
    examples: [
      { japanese: "耳", reading: "みみ", meaning: "Ear" },
      { japanese: "耳鼻科", reading: "じびか", meaning: "ENT clinic" },
    ],
  },
  {
    character: "手",
    meaning: "Hand",
    onyomi: ["シュ"],
    kunyomi: ["て"],
    strokes: 4,
    jlpt: "N5",
    examples: [
      { japanese: "手", reading: "て", meaning: "Hand" },
      { japanese: "上手", reading: "じょうず", meaning: "Skillful" },
    ],
  },
  {
    character: "足",
    meaning: "Foot / Leg",
    onyomi: ["ソク"],
    kunyomi: ["あし", "たりる"],
    strokes: 7,
    jlpt: "N5",
    examples: [
      { japanese: "足", reading: "あし", meaning: "Foot / Leg" },
      { japanese: "足りる", reading: "たりる", meaning: "To be enough" },
    ],
  },
  {
    character: "大",
    meaning: "Big",
    onyomi: ["ダイ", "タイ"],
    kunyomi: ["おお"],
    strokes: 3,
    jlpt: "N5",
    examples: [
      { japanese: "大学", reading: "だいがく", meaning: "University" },
      { japanese: "大きい", reading: "おおきい", meaning: "Big" },
    ],
  },
  {
    character: "小",
    meaning: "Small",
    onyomi: ["ショウ"],
    kunyomi: ["ちい", "こ", "お"],
    strokes: 3,
    jlpt: "N5",
    examples: [
      { japanese: "小さい", reading: "ちいさい", meaning: "Small" },
      {
        japanese: "小学校",
        reading: "しょうがっこう",
        meaning: "Elementary school",
      },
    ],
  },
  {
    character: "中",
    meaning: "Middle / Inside",
    onyomi: ["チュウ"],
    kunyomi: ["なか"],
    strokes: 4,
    jlpt: "N5",
    examples: [
      { japanese: "中", reading: "なか", meaning: "Inside" },
      { japanese: "中国", reading: "ちゅうごく", meaning: "China" },
    ],
  },
  {
    character: "上",
    meaning: "Above / Up",
    onyomi: ["ジョウ", "ショウ"],
    kunyomi: ["うえ", "あ", "のぼ"],
    strokes: 3,
    jlpt: "N5",
    examples: [
      { japanese: "上", reading: "うえ", meaning: "Above" },
      { japanese: "上手", reading: "じょうず", meaning: "Skillful" },
    ],
  },
  {
    character: "下",
    meaning: "Below / Down",
    onyomi: ["カ", "ゲ"],
    kunyomi: ["した", "さ", "くだ"],
    strokes: 3,
    jlpt: "N5",
    examples: [
      { japanese: "下", reading: "した", meaning: "Below" },
      { japanese: "地下", reading: "ちか", meaning: "Underground" },
    ],
  },
  {
    character: "左",
    meaning: "Left",
    onyomi: ["サ"],
    kunyomi: ["ひだり"],
    strokes: 5,
    jlpt: "N5",
    examples: [
      { japanese: "左", reading: "ひだり", meaning: "Left" },
      { japanese: "左手", reading: "ひだりて", meaning: "Left hand" },
    ],
  },
  {
    character: "右",
    meaning: "Right",
    onyomi: ["ウ", "ユウ"],
    kunyomi: ["みぎ"],
    strokes: 5,
    jlpt: "N5",
    examples: [
      { japanese: "右", reading: "みぎ", meaning: "Right" },
      { japanese: "右手", reading: "みぎて", meaning: "Right hand" },
    ],
  },
  {
    character: "年",
    meaning: "Year",
    onyomi: ["ネン"],
    kunyomi: ["とし"],
    strokes: 6,
    jlpt: "N5",
    examples: [
      { japanese: "今年", reading: "ことし", meaning: "This year" },
      { japanese: "一年", reading: "いちねん", meaning: "One year" },
    ],
  },
  {
    character: "今",
    meaning: "Now",
    onyomi: ["コン", "キン"],
    kunyomi: ["いま"],
    strokes: 4,
    jlpt: "N5",
    examples: [
      { japanese: "今", reading: "いま", meaning: "Now" },
      { japanese: "今日", reading: "きょう", meaning: "Today" },
    ],
  },
  {
    character: "白",
    meaning: "White",
    onyomi: ["ハク", "ビャク"],
    kunyomi: ["しろ", "しろい"],
    strokes: 5,
    jlpt: "N5",
    examples: [
      { japanese: "白い", reading: "しろい", meaning: "White" },
      { japanese: "白紙", reading: "はくし", meaning: "Blank paper" },
    ],
  },
  {
    character: "本",
    meaning: "Book / Origin",
    onyomi: ["ホン"],
    kunyomi: ["もと"],
    strokes: 5,
    jlpt: "N5",
    examples: [
      { japanese: "本", reading: "ほん", meaning: "Book" },
      { japanese: "日本", reading: "にほん", meaning: "Japan" },
    ],
  },
  {
    character: "学",
    meaning: "Study / Learning",
    onyomi: ["ガク"],
    kunyomi: ["まな"],
    strokes: 8,
    jlpt: "N5",
    examples: [
      { japanese: "学校", reading: "がっこう", meaning: "School" },
      { japanese: "学生", reading: "がくせい", meaning: "Student" },
    ],
  },
  {
    character: "生",
    meaning: "Life / Birth",
    onyomi: ["セイ", "ショウ"],
    kunyomi: ["い", "う", "なま"],
    strokes: 5,
    jlpt: "N5",
    examples: [
      { japanese: "学生", reading: "がくせい", meaning: "Student" },
      { japanese: "先生", reading: "せんせい", meaning: "Teacher" },
    ],
  },
  {
    character: "先",
    meaning: "Previous / Ahead",
    onyomi: ["セン"],
    kunyomi: ["さき"],
    strokes: 6,
    jlpt: "N5",
    examples: [
      { japanese: "先生", reading: "せんせい", meaning: "Teacher" },
      { japanese: "先月", reading: "せんげつ", meaning: "Last month" },
    ],
  },

  {
    character: "食",
    meaning: "Eat / Food",
    onyomi: ["ショク"],
    kunyomi: ["た", "く"],
    strokes: 9,
    jlpt: "N5",
    examples: [
      { japanese: "食べる", reading: "たべる", meaning: "To eat" },
      { japanese: "食事", reading: "しょくじ", meaning: "Meal" },
    ],
  },
  {
    character: "行",
    meaning: "Go",
    onyomi: ["コウ", "ギョウ"],
    kunyomi: ["い", "ゆ", "おこな"],
    strokes: 6,
    jlpt: "N5",
    examples: [
      { japanese: "行く", reading: "いく", meaning: "To go" },
      { japanese: "銀行", reading: "ぎんこう", meaning: "Bank" },
    ],
  },
  {
    character: "見",
    meaning: "See / Watch",
    onyomi: ["ケン"],
    kunyomi: ["み"],
    strokes: 7,
    jlpt: "N5",
    examples: [
      { japanese: "見る", reading: "みる", meaning: "To see / watch" },
      { japanese: "見学", reading: "けんがく", meaning: "Study visit / Tour" },
    ],
  },
  {
    character: "入",
    meaning: "Enter",
    onyomi: ["ニュウ"],
    kunyomi: ["い", "はい"],
    strokes: 2,
    jlpt: "N5",
    examples: [
      { japanese: "入口", reading: "いりぐち", meaning: "Entrance" },
      { japanese: "入る", reading: "はいる", meaning: "To enter" },
    ],
  },
  {
    character: "出",
    meaning: "Exit / Leave",
    onyomi: ["シュツ"],
    kunyomi: ["で", "だ"],
    strokes: 5,
    jlpt: "N5",
    examples: [
      { japanese: "出口", reading: "でぐち", meaning: "Exit" },
      { japanese: "出る", reading: "でる", meaning: "To leave / come out" },
    ],
  },
  {
    character: "駅",
    meaning: "Station",
    onyomi: ["エキ"],
    kunyomi: [],
    strokes: 14,
    jlpt: "N5",
    examples: [
      { japanese: "駅", reading: "えき", meaning: "Station" },
      {
        japanese: "駅前",
        reading: "えきまえ",
        meaning: "In front of the station",
      },
    ],
  },
  {
    character: "円",
    meaning: "Yen / Circle",
    onyomi: ["エン"],
    kunyomi: ["まる"],
    strokes: 4,
    jlpt: "N5",
    examples: [
      { japanese: "千円", reading: "せんえん", meaning: "1,000 yen" },
      { japanese: "円", reading: "えん", meaning: "Yen" },
    ],
  },
  {
    character: "電",
    meaning: "Electricity",
    onyomi: ["デン"],
    kunyomi: [],
    strokes: 13,
    jlpt: "N5",
    examples: [
      { japanese: "電話", reading: "でんわ", meaning: "Telephone" },
      { japanese: "電車", reading: "でんしゃ", meaning: "Train" },
    ],
  },
  {
    character: "車",
    meaning: "Car / Vehicle",
    onyomi: ["シャ"],
    kunyomi: ["くるま"],
    strokes: 7,
    jlpt: "N5",
    examples: [
      { japanese: "車", reading: "くるま", meaning: "Car" },
      { japanese: "電車", reading: "でんしゃ", meaning: "Train" },
    ],
  },
  {
    character: "店",
    meaning: "Shop / Store",
    onyomi: ["テン"],
    kunyomi: ["みせ"],
    strokes: 8,
    jlpt: "N5",
    examples: [
      { japanese: "店", reading: "みせ", meaning: "Shop" },
      { japanese: "店員", reading: "てんいん", meaning: "Shop assistant" },
    ],
  },
];
