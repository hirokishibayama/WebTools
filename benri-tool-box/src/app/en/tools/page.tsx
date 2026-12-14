import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CategorySection } from "@/components/tools/CategorySection";
import { getEnglishTools } from "@/tools/en";
import type { ToolCategory } from "@/tools/types";

export const metadata: Metadata = {
  title: "All tools",
  description:
    "Free online tools in English: Japanese to English AI translation, full-width/half-width conversion, character counting, and PDF and image compression.",
  alternates: {
    canonical: "/en/tools",
    languages: { ja: "/tools", en: "/en/tools" },
  },
};

export default function EnglishToolsPage() {
  const tools = getEnglishTools();
  const categories = [...new Set(tools.map((t) => t.category))] as ToolCategory[];

  return (
    <Container className="space-y-10 py-8 sm:py-10">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold sm:text-3xl">All tools</h1>
        <p className="text-[var(--color-muted)]">
          {tools.length} free tools in English. Everything runs in your browser unless noted.
        </p>
      </div>

      <div className="space-y-10">
        {categories.map((category) => (
          <CategorySection
            key={category}
            category={category}
            tools={tools.filter((t) => t.category === category)}
            locale="en"
          />
        ))}
      </div>

      <p className="text-sm text-[var(--color-muted)]">
        Looking for more?{" "}
        <Link href="/tools" hrefLang="ja" className="text-[var(--color-accent)] hover:underline">
          See every tool in Japanese
        </Link>
        .
      </p>
    </Container>
  );
}
