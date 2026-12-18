import type { ToolDefinition } from "@/tools/types";

export const hebonRomajiConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "hebon-romaji",
  name: "ヘボン式ローマ字変換（パスポート）",
  description: "ひらがな・カタカナの名前を、パスポートと同じヘボン式ローマ字に変換。「ん」や小さい「っ」、伸ばす音の書き方も自動で直します。",
  category: "convert",
  keywords: ["ヘボン式", "ローマ字", "パスポート", "名前", "変換", "英語表記", "ローマ字表記"],
  seo: {
    title: "ヘボン式ローマ字変換｜パスポートの名前表記を無料でチェック",
    description:
      "ひらがな・カタカナの名前をパスポート用のヘボン式ローマ字に変換。NAMBAのような「ん」の書き方、HATCHOのような「っち」、伸ばす音を書かないルールに対応。ブラウザ内で完結。",
    h1: "ヘボン式ローマ字変換ツール（パスポート表記）",
  },
  howTo: [
    {
      title: "名前の読みを入力",
      description: "ひらがなかカタカナで入力します。姓と名の間にスペースを入れると、それぞれを変換します。",
    },
    {
      title: "ローマ字を確認",
      description: "パスポートと同じ大文字のヘボン式で表示します。伸ばす音を書くかどうかも切り替えられます。",
    },
    {
      title: "結果をコピー",
      description: "クリックで変換結果をコピーできます。",
    },
  ],
  faqs: [
    {
      question: "「おおの」や「さとう」はどう書きますか？",
      answer:
        "パスポートのヘボン式では、伸ばす音のOやUは書きません。おおのはONO、さとうはSATOです。OHNOのような書き方は、事前の相談と書類が必要です。",
    },
    {
      question: "「なんば」がNANBAではなくNAMBAになるのはなぜですか？",
      answer: "B・M・Pの前の「ん」はMと書くルールがあるためです。ほんまはHOMMA、さんぺいはSAMPEIになります。",
    },
    {
      question: "漢字の名前を入れられますか？",
      answer: "漢字の読みは人によって違うため、このツールはひらがなとカタカナだけに対応しています。読みをかなで入力してください。",
    },
  ],
  relatedSlugs: ["zenkaku-hankaku", "text-counter", "wareki-seireki"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-19",
  tier: "free",
  limits: { adsEnabled: true },
};
