import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { localePrefix } from "@/lib/i18n";
import type { ToolDefinition } from "@/tools/types";
import { getRelatedTools } from "@/tools/registry";
import { getRelatedEnglishTools } from "@/tools/en";
import { getGuidesForTool } from "@/guides";
import { AdSlot } from "@/components/ads/AdSlot";
import { ToolCard } from "@/components/tools/ToolCard";

type ToolPageShellProps = {
  tool: ToolDefinition;
  children: ReactNode;
  locale?: Locale;
};

const LABELS = {
  ja: {
    home: "ホーム",
    tools: "ツール一覧",
    workArea: (name: string) => `${name}の操作エリア`,
    howTo: "使い方",
    guides: "くわしい解説",
    faq: "よくある質問",
    related: "関連ツール",
  },
  en: {
    home: "Home",
    tools: "All tools",
    workArea: (name: string) => `${name} workspace`,
    howTo: "How to use",
    guides: "Guides",
    faq: "FAQ",
    related: "Related tools",
  },
} as const;

export function ToolPageShell({ tool, children, locale = "ja" }: ToolPageShellProps) {
  const t = LABELS[locale];
  const prefix = localePrefix(locale);
  const related =
    locale === "en" ? getRelatedEnglishTools(tool.slug) : getRelatedTools(tool.slug);
  // Guides are written in Japanese, so they are listed on Japanese pages only.
  const guides = locale === "en" ? [] : getGuidesForTool(tool.slug);

  return (
    <div className="space-y-10 py-8 sm:py-10">
      <div className="space-y-3">
        <p className="text-sm text-[var(--color-muted)]">
          <Link href={prefix || "/"} className="hover:text-[var(--color-text)]">
            {t.home}
          </Link>
          <span className="mx-2">/</span>
          <Link href={`${prefix}/tools`} className="hover:text-[var(--color-text)]">
            {t.tools}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--color-text)]">{tool.name}</span>
        </p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{tool.seo.h1}</h1>
        <p className="max-w-2xl text-[var(--color-muted)]">{tool.description}</p>
      </div>

      <AdSlot slot="top" />

      <section
        aria-label={t.workArea(tool.name)}
        className="rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] sm:p-6"
      >
        {children}
      </section>

      <AdSlot slot="in-content" />

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t.howTo}</h2>
        <ol className="space-y-3">
          {tool.howTo.map((step, index) => (
            <li key={step.title} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-sm font-semibold text-[var(--color-accent)]">
                {index + 1}
              </span>
              <div>
                <p className="font-medium">{step.title}</p>
                <p className="text-sm text-[var(--color-muted)]">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {guides.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">{t.guides}</h2>
          <ul className="space-y-2">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="text-[var(--color-accent)] underline-offset-4 hover:underline"
                >
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t.faq}</h2>
        <div className="space-y-3">
          {tool.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3"
            >
              <summary className="cursor-pointer list-none font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-2">
                  {faq.question}
                  <span className="text-[var(--color-muted)] transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">{t.related}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ToolCard key={item.slug} tool={item} locale={locale} />
            ))}
          </div>
        </section>
      )}

      <AdSlot slot="bottom" />
    </div>
  );
}
