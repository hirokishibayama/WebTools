import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { getAllGuides } from "@/guides";
import { getToolBySlug } from "@/tools/registry";

export const metadata: Metadata = {
  title: "使い方ガイド",
  description: "便利ツールの使い方と、計算や変換の考え方をまとめたガイド記事の一覧です。",
};

export default function GuidesPage() {
  const guides = getAllGuides();

  return (
    <Container className="space-y-8 py-8 sm:py-10">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold sm:text-3xl">使い方ガイド</h1>
        <p className="text-[var(--color-muted)]">
          ツールの使い方と、計算や変換でよく迷うポイントをまとめています。
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {guides.map((guide) => {
          const tool = getToolBySlug(guide.toolSlug);
          return (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="block h-full rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-accent)]"
              >
                {tool && (
                  <p className="text-xs font-medium text-[var(--color-accent)]">{tool.name}</p>
                )}
                <p className="mt-1 font-semibold">{guide.title}</p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{guide.description}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
