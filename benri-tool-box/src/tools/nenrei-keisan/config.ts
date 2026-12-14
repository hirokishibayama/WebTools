import type { ToolDefinition } from "@/tools/types";

export const nenreiKeisanConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "nenrei-keisan",
  name: "年齢計算",
  description:
    "生年月日から満年齢と数え年を計算。次の誕生日までの日数、生まれ年の干支、小学校の入学年もわかります。",
  category: "convert",
  keywords: ["年齢", "計算", "満年齢", "数え年", "生年月日", "何歳", "干支", "早生まれ", "入学年"],
  seo: {
    title: "年齢計算｜生年月日から満年齢・数え年を無料で計算",
    description:
      "生年月日を入れるだけで、今日や指定した日時点の満年齢と数え年を計算。次の誕生日までの日数、干支、小学校の入学年も表示。ブラウザ内で完結。",
    h1: "年齢計算ツール",
  },
  howTo: [
    {
      title: "生年月日を入力",
      description: "カレンダーから生年月日を選びます。",
    },
    {
      title: "基準日を選ぶ",
      description: "最初は今日になっています。書類の提出日など、別の日時点の年齢も出せます。",
    },
    {
      title: "結果を見る",
      description: "満年齢と数え年、次の誕生日までの日数などが表示されます。満年齢はクリックでコピーできます。",
    },
  ],
  faqs: [
    {
      question: "満年齢と数え年の違いは何ですか？",
      answer:
        "満年齢は生まれたときを0歳とし、誕生日ごとに1歳増えます。数え年は生まれたときを1歳とし、毎年1月1日に1歳増えます。役所の書類や履歴書は満年齢です。",
    },
    {
      question: "2月29日生まれの年齢はどうなりますか？",
      answer:
        "うるう年でない年は、3月1日に1歳増える扱いで計算しています。法律上は2月28日が終わった時点で年をとるので、同じタイミングです。",
    },
    {
      question: "早生まれの小学校入学はいつですか？",
      answer:
        "4月2日から翌年4月1日までに生まれた子が同じ学年です。1月1日から4月1日までの早生まれは、前の年に生まれた子と一緒に入学します。",
    },
    {
      question: "干支はいつから切り替わりますか？",
      answer:
        "このツールは生まれた年（1月1日から12月31日）で干支を出しています。立春で切り替える数え方もあり、1月1日から2月3日ごろに生まれた人は前の年の干支とされることがあります。",
    },
  ],
  relatedSlugs: ["wareki-seireki", "nissu-keisan", "gensen-choshu"],
  status: "published",
  isNew: true,
  isPopular: false,
  publishedAt: "2026-12-14",
  tier: "free",
  limits: { adsEnabled: true },
};
