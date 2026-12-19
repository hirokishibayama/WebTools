import type { ToolDefinition } from "@/tools/types";

export const jikyuKansanConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "jikyu-kansan",
  name: "時給・月給・年収換算",
  description: "時給・日給・月給・年収をまとめて換算。1日の労働時間、月の勤務日数、ボーナスの月数を変えて計算できます。",
  category: "convert",
  keywords: ["時給", "月給", "年収", "日給", "換算", "計算", "給与", "アルバイト", "転職"],
  seo: {
    title: "時給・月給・年収換算｜時給から年収、年収から時給を無料で計算",
    description:
      "時給・日給・月給・年収をまとめて換算。1日の労働時間、月の勤務日数、ボーナスの月数を入れて、求人の条件をくらべられます。ブラウザ内で完結。",
    h1: "時給・月給・年収換算ツール",
  },
  howTo: [
    {
      title: "わかっている金額を入れる",
      description: "時給・日給・月給・年収のどれかを選び、金額を入力します。",
    },
    {
      title: "働き方を合わせる",
      description: "1日の労働時間、月の勤務日数、ボーナスが何か月分かを入れると、その条件で換算します。",
    },
    {
      title: "結果をコピー",
      description: "4つの金額はクリックで数字だけをコピーできます。",
    },
  ],
  faqs: [
    {
      question: "時給1,200円でフルタイムだと年収はいくらですか？",
      answer:
        "1日8時間・月20日で計算すると、月給は192,000円、年収は2,304,000円です（ボーナスなし、残業なし）。",
    },
    {
      question: "年収にボーナスは入っていますか？",
      answer:
        "「ボーナス（月数）」に入れた分だけ入ります。たとえば2か月分なら、年収＝月給×14として計算し、時給は月給をもとに出します。",
    },
    {
      question: "手取り額も出せますか？",
      answer:
        "このツールは税金や社会保険料を引く前の金額（額面）を換算します。手取りは住んでいる地域や扶養の有無で変わるため、目安として額面の7〜8割程度と考える人が多いです。",
    },
  ],
  relatedSlugs: ["gensen-choshu", "nissu-keisan", "shohizei-keisan"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-18",
  tier: "free",
  limits: { adsEnabled: true },
};
