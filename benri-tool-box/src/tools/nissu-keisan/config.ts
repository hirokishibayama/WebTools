import type { ToolDefinition } from "@/tools/types";

export const nissuKeisanConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "nissu-keisan",
  name: "日数計算",
  description:
    "2つの日付の間が何日か、ある日から何日後・何日前かを計算。初日を含めるかどうかも切り替えられ、平日の日数も分かります。",
  category: "convert",
  keywords: ["日数計算", "何日後", "何日前", "日付計算", "期間", "営業日", "カウントダウン"],
  seo: {
    title: "日数計算｜何日後・何日前・期間の日数を無料で計算",
    description:
      "日付と日付の間の日数、○日後・○日前の日付、平日の日数を計算。初日を含める・含めないの切り替えにも対応。ブラウザ内で完結。",
    h1: "日数計算ツール",
  },
  howTo: [
    {
      title: "計算の種類を選ぶ",
      description: "「期間の日数」か「○日後・○日前」を選びます。",
    },
    {
      title: "日付と条件を入力",
      description: "開始日と終了日、または開始日と日数を入れます。初日を含めるかも選べます。",
    },
    {
      title: "結果を確認",
      description: "日数や日付、曜日、平日の日数がすぐに表示されます。",
    },
  ],
  faqs: [
    {
      question: "初日を含めるのと含めないのでは何が違いますか？",
      answer:
        "12月1日から12月10日までの場合、含めないと9日、含めると10日です。契約や法律の期間は、民法の定めで初日を含めないのが原則です。",
    },
    {
      question: "平日の日数に祝日は含まれますか？",
      answer: "このツールの平日は月曜〜金曜の数で、祝日は差し引いていません。祝日がある週は、その分を引いて考えてください。",
    },
    {
      question: "うるう年も正しく計算されますか？",
      answer: "はい。2月29日を含むうるう年も、カレンダーどおりに計算します。",
    },
  ],
  relatedSlugs: ["wareki-seireki", "shohizei-keisan", "text-counter"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-14",
  tier: "free",
  limits: { adsEnabled: true },
};
