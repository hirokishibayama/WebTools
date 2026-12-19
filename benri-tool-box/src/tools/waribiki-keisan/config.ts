import type { ToolDefinition } from "@/tools/types";

export const waribikiKeisanConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "waribiki-keisan",
  name: "割引計算",
  description: "〇%オフや〇割引の値段、割引額、二重割引の実質割引率をまとめて計算。元値と売値から何%引きかも出せます。",
  category: "convert",
  keywords: ["割引", "値引き", "%オフ", "割引率", "〇割引", "二重割引", "セール", "計算"],
  seo: {
    title: "割引計算｜〇%オフ・〇割引の値段と割引率を無料で計算",
    description:
      "定価と割引率から割引後の値段と割引額を計算。〇割引にも対応し、「30%オフからさらに10%オフ」のような二重割引の実質割引率も表示。元値と売値から何%引きかも出せます。ブラウザ内で完結。",
    h1: "割引計算ツール",
  },
  howTo: [
    {
      title: "計算したい内容を選ぶ",
      description: "割引後の値段を出すか、元値と売値から割引率を出すかを選びます。",
    },
    {
      title: "値段と割引を入力",
      description: "割引は%か割（3割＝30%）を選べます。さらに割引がある場合は2つ目の割引も入れます。",
    },
    {
      title: "結果をコピー",
      description: "割引後の値段や割引額はクリックで数字だけをコピーできます。",
    },
  ],
  faqs: [
    {
      question: "3割引は何%オフですか？",
      answer: "30%オフと同じです。1割は10%で、2割5分なら25%です。",
    },
    {
      question: "30%オフからさらに10%オフは、40%オフになりますか？",
      answer:
        "なりません。2つ目の割引は1つ目の割引後の値段にかかるため、実質の割引率は37%です。10,000円なら7,000円からさらに10%引いて6,300円になります。",
    },
    {
      question: "1円未満の端数はどうなりますか？",
      answer:
        "このツールでは割引後の値段の1円未満を切り捨てて表示します。端数の扱いはお店によって違うため、実際の値段と1円ずれることがあります。",
    },
  ],
  relatedSlugs: ["shohizei-keisan", "gensen-choshu", "nissu-keisan"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-17",
  tier: "free",
  limits: { adsEnabled: true },
};
