import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ToolCard } from "@/components/tools/ToolCard";
import { SITE_DESCRIPTION_EN, SITE_NAME_EN } from "@/lib/site";
import { getEnglishTools } from "@/tools/en";

export const metadata: Metadata = {
  alternates: {
    canonical: "/en",
    languages: { ja: "/", en: "/en" },
  },
};

export default function EnglishHomePage() {
  const tools = getEnglishTools();

  return (
    <Container className="space-y-14 py-10 sm:py-14">
      <section className="space-y-5">
        <p className="text-sm font-medium tracking-wide text-[var(--color-accent)]">
          Free online tools for life and work in Japan
        </p>
        <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">{SITE_NAME_EN}</h1>
        <p className="max-w-xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
          {SITE_DESCRIPTION_EN}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/en/tools"
            className="rounded-[var(--radius)] bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--color-accent-hover)]"
          >
            See all tools
          </Link>
          <Link
            href="/en/tools/ai-proofread"
            className="rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm font-medium transition hover:bg-[var(--color-bg)]"
          >
            Translate Japanese to English
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Tools</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} locale="en" />
          ))}
        </div>
      </section>

      <section className="space-y-2 text-sm text-[var(--color-muted)]">
        <p>
          More tools, such as a Japanese era (wareki) converter and a consumption tax calculator,
          are available{" "}
          <Link href="/tools" hrefLang="ja" className="text-[var(--color-accent)] hover:underline">
            in Japanese
          </Link>
          .
        </p>
      </section>
    </Container>
  );
}
