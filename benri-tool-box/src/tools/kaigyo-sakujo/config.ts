import type { ToolDefinition } from "@/tools/types";

export const kaigyoSakujoConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "kaigyo-sakujo",
  name: "改行削除",
  description:
    "PDFやメールからコピーした文章の余分な改行をまとめて削除。段落だけ残す、空行だけ消す、英文は単語の間に空白を入れる、も選べます。",
  category: "text",
  keywords: ["改行", "改行削除", "改行 消す", "空行 削除", "PDF コピー 改行", "テキスト整形", "空白 削除"],
  seo: {
    title: "改行削除ツール｜PDFからコピーした文章の改行・空行をまとめて消す（無料）",
    description:
      "貼り付けた文章の改行を一括で削除します。段落の区切りは残す、空行だけ消す、行頭・行末の空白を消すにも対応。日本語はそのままつなぎ、英文は単語の間に空白を入れます。ブラウザ内で完結。",
    h1: "改行削除ツール",
  },
  howTo: [
    {
      title: "文章を貼り付ける",
      description: "PDFやメール、Webページからコピーした文章を入力欄に貼り付けます。",
    },
    {
      title: "消し方を選ぶ",
      description: "改行をすべて消すか、段落の区切りだけ残すか、空行だけ消すかを選びます。",
    },
    {
      title: "結果をコピー",
      description: "整えた文章を「結果をコピー」で取り出し、使いたい場所に貼り付けます。",
    },
  ],
  faqs: [
    {
      question: "PDFからコピーすると、なぜ文の途中で改行が入るのですか？",
      answer:
        "PDFは紙面の見た目を保つ形式で、行の折り返し位置に改行が入ったままコピーされるためです。このツールで改行を消すと、1つの文につながります。",
    },
    {
      question: "英語の文章で改行を消すと単語がくっつきませんか？",
      answer:
        "「自動」のままなら、改行の前後が英数字のときだけ空白を入れてつなぐので、単語はくっつきません。日本語の部分は空白なしでつなぎます。",
    },
    {
      question: "入力した文章はどこかに送られますか？",
      answer: "送られません。処理はすべてお使いのブラウザの中で行い、文章を保存もしません。",
    },
  ],
  relatedSlugs: ["text-counter", "zenkaku-hankaku", "ai-proofread"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-28",
  tier: "free",
  limits: { adsEnabled: true },
};
