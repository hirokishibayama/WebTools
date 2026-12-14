import type { ToolDefinition } from "@/tools/types";

export const gensenChoshuConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "gensen-choshu",
  name: "源泉徴収税計算",
  description:
    "フリーランスへの報酬の源泉徴収税額（10.21%）と振込額を計算。手取りから請求額を逆算することもできます。",
  category: "convert",
  keywords: ["源泉徴収", "計算", "10.21%", "報酬", "フリーランス", "手取り", "逆算", "請求書", "個人事業主"],
  seo: {
    title: "源泉徴収税計算｜報酬の10.21%と振込額を無料で計算・逆算",
    description:
      "原稿料やデザイン料など、個人への報酬の源泉徴収税額と振込額を計算。100万円超の20.42%、消費税の扱い、手取りからの逆算に対応。ブラウザ内で完結。",
    h1: "源泉徴収税計算ツール",
  },
  howTo: [
    {
      title: "計算のしかたを選ぶ",
      description: "報酬額から振込額を出すか、受け取りたい振込額から報酬額を逆算するかを選びます。",
    },
    {
      title: "金額と消費税を入れる",
      description: "金額を入れ、消費税を上乗せするかどうかを選びます。",
    },
    {
      title: "結果をコピー",
      description: "報酬・消費税・源泉徴収税額・振込額が表示され、クリックでコピーできます。",
    },
  ],
  faqs: [
    {
      question: "源泉徴収の税率はいくつですか？",
      answer:
        "1回の支払いが100万円以下なら10.21%です。100万円を超えると、超えた部分が20.42%になり、100万円までの分の102,100円と合わせた額になります。1円未満は切り捨てです。",
    },
    {
      question: "消費税にも源泉徴収がかかりますか？",
      answer:
        "原則は消費税を含めた金額にかかります。ただし請求書で報酬と消費税がはっきり分かれていれば、報酬の額だけを対象にしてかまいません。",
    },
    {
      question: "2027年から税率は変わりますか？",
      answer:
        "2027年1月から防衛特別所得税が加わりますが、復興特別所得税が下がるため、合わせた税率は10.21%と20.42%のまま変わりません。",
    },
    {
      question: "どんな報酬に源泉徴収がかかりますか？",
      answer:
        "会社などが個人に払う原稿料、講演料、デザイン料、翻訳料などです。対象かどうかは報酬の種類で決まるので、迷ったら国税庁の案内や税務署で確かめてください。",
    },
  ],
  relatedSlugs: ["shohizei-keisan", "nissu-keisan", "nenrei-keisan"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-14",
  tier: "free",
  limits: { adsEnabled: true },
};
