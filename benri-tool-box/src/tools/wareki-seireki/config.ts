import type { ToolDefinition } from "@/tools/types";

export const warekiSeirekiConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "wareki-seireki",
  name: "和暦・西暦変換",
  description:
    "西暦⇔和暦（令和・平成・昭和・大正・明治）を年や日付で変換。改元の年や元年表記、満年齢もすぐ分かります。",
  category: "convert",
  keywords: ["和暦", "西暦", "変換", "令和", "平成", "昭和", "早見表", "元号"],
  seo: {
    title: "和暦・西暦変換｜令和・平成・昭和を無料で変換",
    description:
      "西暦と和暦を年・日付で相互変換。改元の年は両方の元号を表示し、早見表と満年齢も確認できます。ブラウザ内で完結。",
    h1: "和暦・西暦変換ツール",
  },
  howTo: [
    {
      title: "変換の向きを選ぶ",
      description: "「西暦→和暦」「和暦→西暦」「日付で変換」から選びます。",
    },
    {
      title: "年や日付を入力",
      description: "数字を入れると、すぐ下に変換結果と今年時点の満年齢が表示されます。",
    },
    {
      title: "結果をコピー",
      description: "「結果をコピー」で書類やメールにそのまま貼り付けられます。",
    },
  ],
  faqs: [
    {
      question: "2019年は平成と令和のどちらですか？",
      answer:
        "4月30日までが平成31年、5月1日からが令和元年です。日付が分かる場合は「日付で変換」を使うと正確です。",
    },
    {
      question: "「元年」とは何ですか？",
      answer: "元号が変わった最初の年のことで、1年目を「元年」と書きます。令和元年は2019年です。",
    },
    {
      question: "明治の初めの日付も変換できますか？",
      answer:
        "年の変換は明治元年（1868年）から対応しています。日本が今の暦に切り替えた1873年（明治6年）より前は旧暦のため、日付の変換は1873年1月1日以降に対応しています。",
    },
  ],
  relatedSlugs: ["nissu-keisan", "shohizei-keisan", "text-counter"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-14",
  tier: "free",
  limits: { adsEnabled: true },
};
