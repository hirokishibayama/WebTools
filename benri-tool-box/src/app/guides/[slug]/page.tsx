import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { GuideBody } from "@/components/guides/GuideBody";
import { Container } from "@/components/layout/Container";
import { getAllGuides, getGuideBySlug } from "@/guides";
import { getToolBySlug } from "@/tools/registry";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
    },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  const tool = getToolBySlug(guide.toolSlug);

  return (
    <Container>
      <article className="mx-auto max-w-3xl space-y-8 py-8 sm:py-10">
        <div className="space-y-3">
          <p className="text-sm text-[var(--color-muted)]">
            <Link href="/" className="hover:text-[var(--color-text)]">
              ホーム
            </Link>
            <span className="mx-2">/</span>
            <Link href="/guides" className="hover:text-[var(--color-text)]">
              使い方ガイド
            </Link>
          </p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{guide.title}</h1>
          <p className="text-xs text-[var(--color-muted)]">
            公開日 <time dateTime={guide.publishedAt}>{guide.publishedAt.replaceAll("-", "/")}</time>
          </p>
          <p className="leading-relaxed">{guide.lead}</p>
        </div>

        {tool && (
          <Link
            href={`/tools/${tool.slug}`}
            className="block rounded-[var(--radius)] border border-[var(--color-accent)] bg-[var(--color-accent-soft)] p-4 font-medium text-[var(--color-accent)]"
          >
            {tool.name}を無料で使う →
          </Link>
        )}

        <AdSlot slot="top" />

        <GuideBody sections={guide.sections} />

        <AdSlot slot="in-content" />

        {tool && (
          <Link
            href={`/tools/${tool.slug}`}
            className="block rounded-[var(--radius)] border border-[var(--color-accent)] bg-[var(--color-accent-soft)] p-4 text-center font-medium text-[var(--color-accent)]"
          >
            {tool.name}を開く
          </Link>
        )}
      </article>
    </Container>
  );
}
