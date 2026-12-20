import type { ToolDefinition } from "@/tools/types";

export const imageCompressConfig: Omit<ToolDefinition, "loadComponent"> = {
  slug: "image-compress",
  name: "画像圧縮",
  description:
    "画像を軽量化して容量を小さく。PNG / JPEG / WebP をブラウザ内で圧縮し、元サイズ・圧縮後サイズ・削減率を確認してダウンロード。",
  category: "image",
  keywords: ["画像圧縮", "画像 軽量化", "容量を小さく", "PNG", "JPEG", "WebP", "容量削減", "写真 圧縮"],
  seo: {
    title: "画像の軽量化・圧縮｜PNG・JPEG・WebPの容量を無料で小さく",
    description:
      "画像を軽量化して容量を小さくする無料ツール。PNG / JPEG / WebP対応。写真をサーバーに送らずブラウザ内で圧縮し、削減率を確認してダウンロードできます。",
    h1: "画像圧縮（軽量化）ツール",
  },
  howTo: [
    {
      title: "品質を調整",
      description: "スライダーで圧縮品質を選びます（低いほど小さくなります）。",
    },
    {
      title: "画像を選択",
      description: "PNG / JPEG / WebP ファイルをドラッグ＆ドロップします。",
    },
    {
      title: "結果をダウンロード",
      description: "元サイズ・圧縮後・削減率を確認し、ダウンロードします。",
    },
  ],
  faqs: [
    {
      question: "対応形式は？",
      answer: "PNG、JPEG、WebP に対応しています。",
    },
    {
      question: "画像はサーバーに送られますか？",
      answer: "いいえ。圧縮はブラウザ内で完結します。",
    },
  ],
  relatedSlugs: ["pdf-compress"],
  status: "published",
  isNew: true,
  isPopular: true,
  publishedAt: "2026-08-04",
  tier: "free",
  limits: { maxFileBytes: 20 * 1024 * 1024, adsEnabled: true },
};
