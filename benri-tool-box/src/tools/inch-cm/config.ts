import type { ToolDefinition } from "@/tools/types";

export const inchCmConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "inch-cm",
  name: "インチ・センチ変換",
  description: "インチとセンチをすぐに換算。テレビやモニターの「〇インチ」から、画面の横幅と高さも計算できます。",
  category: "convert",
  keywords: ["インチ", "センチ", "cm", "変換", "換算", "テレビ", "モニター", "画面サイズ", "ジーンズ"],
  seo: {
    title: "インチ・センチ変換｜テレビの画面サイズ（横幅・高さ）も無料で計算",
    description:
      "インチからセンチ、センチからインチを換算。テレビやモニターの〇インチから、16:9などの画面の横幅と高さも出せます。1インチ＝2.54cmで計算。ブラウザ内で完結。",
    h1: "インチ・センチ変換ツール",
  },
  howTo: [
    {
      title: "単位を選んで入力",
      description: "インチかセンチを選び、数字を入れると、もう一方の単位に換算します。",
    },
    {
      title: "画面サイズも見る",
      description: "テレビやモニターなら、画面の比率を選ぶと横幅と高さも表示します。",
    },
    {
      title: "結果をコピー",
      description: "数字をクリックするとコピーできます。",
    },
  ],
  faqs: [
    {
      question: "1インチは何センチですか？",
      answer: "ちょうど2.54cmです。インチの数字に2.54を掛けるとセンチ、センチを2.54で割るとインチになります。",
    },
    {
      question: "テレビの〇インチはどこの長さですか？",
      answer:
        "画面の対角線（左下から右上まで）の長さです。横幅ではないので、置き場所に入るかは横幅と高さで確かめます。",
    },
    {
      question: "55インチのテレビの横幅は？",
      answer: "画面の比率が16:9なら、画面部分の横幅は約121.8cm、高さは約68.5cmです。本体は枠やスタンドの分だけ大きくなります。",
    },
  ],
  relatedSlugs: ["tsubo-heibei", "waribiki-keisan", "shohizei-keisan"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-20",
  tier: "free",
  limits: { adsEnabled: true },
};
