export type VocabularyEntry = {
  japanese: string;
  reading: string;
  romaji: string;
  meaning: string;
  category: string;
  example: string;
  exampleMeaning: string;
};
export const vocabularyData: VocabularyEntry[] = [
  {
    japanese: "こんにちは",
    reading: "こんにちは",
    romaji: "Konnichiwa",
    meaning: "Hello",
    category: "Greetings",
    example: "こんにちは、田中さん。",
    exampleMeaning: "Hello, Tanaka.",
  },
  {
    japanese: "ありがとう",
    reading: "ありがとう",
    romaji: "Arigatou",
    meaning: "Thank you",
    category: "Greetings",
    example: "ありがとう！",
    exampleMeaning: "Thank you!",
  },
  {
    japanese: "水",
    reading: "みず",
    romaji: "Mizu",
    meaning: "Water",
    category: "Everyday",
    example: "水を飲みます。",
    exampleMeaning: "I drink water.",
  },
  {
    japanese: "食べる",
    reading: "たべる",
    romaji: "Taberu",
    meaning: "To eat",
    category: "Everyday",
    example: "りんごを食べます。",
    exampleMeaning: "I eat an apple.",
  },
  {
    japanese: "飲む",
    reading: "のむ",
    romaji: "Nomu",
    meaning: "To drink",
    category: "Everyday",
    example: "水を飲みます。",
    exampleMeaning: "I drink water.",
  },
  {
    japanese: "見る",
    reading: "みる",
    romaji: "Miru",
    meaning: "To see / watch",
    category: "Everyday",
    example: "テレビを見ます。",
    exampleMeaning: "I watch television.",
  },
  {
    japanese: "聞く",
    reading: "きく",
    romaji: "Kiku",
    meaning: "To listen / ask",
    category: "Everyday",
    example: "音楽を聞きます。",
    exampleMeaning: "I listen to music.",
  },
  {
    japanese: "行く",
    reading: "いく",
    romaji: "Iku",
    meaning: "To go",
    category: "Everyday",
    example: "学校に行きます。",
    exampleMeaning: "I go to school.",
  },
  {
    japanese: "来る",
    reading: "くる",
    romaji: "Kuru",
    meaning: "To come",
    category: "Everyday",
    example: "友達が来ます。",
    exampleMeaning: "My friend is coming.",
  },
  {
    japanese: "今日",
    reading: "きょう",
    romaji: "Kyou",
    meaning: "Today",
    category: "Everyday",
    example: "今日は暑いです。",
    exampleMeaning: "It is hot today.",
  },
  {
    japanese: "明日",
    reading: "あした",
    romaji: "Ashita",
    meaning: "Tomorrow",
    category: "Everyday",
    example: "明日、学校に行きます。",
    exampleMeaning: "I am going to school tomorrow.",
  },
];
