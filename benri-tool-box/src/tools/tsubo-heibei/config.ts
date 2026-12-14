import type { ToolDefinition } from "@/tools/types";

export const tsuboHeibeiConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "tsubo-heibei",
  name: "坪・平米変換",
  description: "坪と平米（㎡）と畳をまとめて換算。物件探しや土地の広さの確認に使えます。早見表つき。",
  category: "convert",
  keywords: ["坪", "平米", "㎡", "畳", "換算", "変換", "広さ", "土地", "間取り"],
  seo: {
    title: "坪・平米変換｜坪・㎡・畳を無料でまとめて換算",
    description:
      "坪から平米（㎡）、平米から坪、畳の広さをまとめて換算。1坪＝約3.3058㎡で正確に計算し、早見表も表示。ブラウザ内で完結。",
    h1: "坪・平米変換ツール",
  },
  howTo: [
    {
      title: "単位を選ぶ",
      description: "入力する数字が平米・坪・畳のどれかを選びます。",
    },
    {
      title: "広さを入力",
      description: "数字を入れると、3つの単位の換算結果がすぐに出ます。",
    },
    {
      title: "結果をコピー",
      description: "それぞれの数字はクリックでコピーできます。",
    },
  ],
  faqs: [
    {
      question: "1坪は何平米ですか？",
      answer:
        "1坪は約3.3058㎡です。正確には400÷121㎡で、6尺四方の広さです。坪数に3.3058を掛けると㎡、㎡に0.3025を掛けると坪になります。",
    },
    {
      question: "1畳は何平米ですか？",
      answer:
        "畳の大きさは地域で違い、江戸間や京間などがあります。不動産広告では1畳を1.62㎡以上として表示する決まりがあるため、このツールは1.62㎡で計算しています。",
    },
    {
      question: "1坪は何畳ですか？",
      answer: "おおむね2畳です。このツールの基準（1畳＝1.62㎡）では約2.04畳になります。",
    },
  ],
  relatedSlugs: ["shohizei-keisan", "nissu-keisan", "wareki-seireki"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-14",
  tier: "free",
  limits: { adsEnabled: true },
};
