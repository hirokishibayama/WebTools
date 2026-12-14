import type { Metadata } from "next";
import "./globals.css";
import { AdSenseScript } from "@/components/ads/AdSenseScript";
import { Analytics } from "@/components/analytics/Analytics";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Everyday Japan — Ordinary Japanese Life, Explained",
    template: "%s | Everyday Japan",
  },
  description:
    "Understand the ordinary details of Japanese life through calm, practical stories written for first-time visitors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
        <AdSenseScript />
        <Analytics />
      </body>
    </html>
  );
}
