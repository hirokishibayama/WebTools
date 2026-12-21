import type { Metadata } from "next";
import "./globals.css";
import { AdSenseScript } from "@/components/ads/AdSenseScript";
import { Analytics } from "@/components/analytics/Analytics";
import { TravelpayoutsScript } from "@/components/affiliate/TravelpayoutsScript";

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
      <head>
        {/* impact.com site ownership check (Airalo affiliate program) */}
        {/* impact.com reads the value attribute, not content */}
        <meta
          name="impact-site-verification"
          {...{ value: "a8429463-9031-44ef-be6b-31898dc20192" }}
        />
      </head>
      <body className="min-h-screen antialiased">
        {children}
        <AdSenseScript />
        <Analytics />
        <TravelpayoutsScript />
      </body>
    </html>
  );
}
