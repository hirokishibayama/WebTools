import type { ToolDefinition } from "@/tools/types";

export const shohizeiKeisanConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "shohizei-keisan",
  name: "消費税計算",
  description:
    "税抜→税込、税込→税抜を10%・8%（軽減税率）で計算。端数の切り捨て・四捨五入・切り上げも選べます。",
  category: "convert",
  keywords: ["消費税", "計算", "税込", "税抜", "10%", "8%", "軽減税率", "内税", "外税"],
  seo: {
    title: "消費税計算｜税込・税抜を10%・8%で無料計算",
    description:
      "税抜から税込、税込から税抜と消費税額を計算。10%と軽減税率8%、端数処理（切り捨て・四捨五入・切り上げ）に対応。ブラウザ内で完結。",
    h1: "消費税計算ツール",
  },
  howTo: [
    {
      title: "金額を入力",
      description: "計算したい金額を円で入れます。",
    },
    {
      title: "条件を選ぶ",
      description: "入れた金額が税抜か税込か、税率（10%か8%）、端数の処理を選びます。",
    },
    {
      title: "結果をコピー",
      description: "税抜・消費税・税込の3つが表示され、それぞれコピーできます。",
    },
  ],
  faqs: [
    {
      question: "税込から税抜はどう計算しますか？",
      answer:
        "税率10%なら税込金額を1.1で割り、8%なら1.08で割ります。割り切れない端数は、選んだ方法で処理します。",
    },
    {
      question: "8%になるのはどんなときですか？",
      answer:
        "軽減税率の対象で、酒類と外食を除く飲食料品と、週2回以上発行される定期購読の新聞です。それ以外は基本的に10%です。",
    },
    {
      question: "端数は切り捨てと四捨五入のどちらが正しいですか？",
      answer:
        "法律で決まった方法はなく、お店や会社ごとに決めています。切り捨てがよく使われます。請求書の相手先と同じ方法に合わせると金額がずれません。",
    },
  ],
  relatedSlugs: ["wareki-seireki", "nissu-keisan", "zenkaku-hankaku"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-14",
  tier: "free",
  limits: { adsEnabled: true },
};
