import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { ToolRunner } from "@/components/tools/ToolRunner";
import { getEnglishSlugs, getEnglishToolBySlug } from "@/tools/en";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getEnglishSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getEnglishToolBySlug(slug);
  if (!tool) return {};

  return {
    title: tool.seo.title,
    description: tool.seo.description,
    keywords: tool.keywords,
    alternates: {
      canonical: `/en/tools/${slug}`,
      languages: { ja: `/tools/${slug}`, en: `/en/tools/${slug}` },
    },
    openGraph: {
      title: tool.seo.title,
      description: tool.seo.description,
      locale: "en_US",
    },
  };
}

export default async function EnglishToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getEnglishToolBySlug(slug);
  if (!tool) notFound();

  return (
    <Container>
      <ToolPageShell tool={tool} locale="en">
        <ToolRunner slug={slug} locale="en" />
      </ToolPageShell>
    </Container>
  );
}
