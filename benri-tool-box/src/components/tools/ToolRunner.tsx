"use client";

import { lazy, Suspense, useMemo } from "react";
import type { Locale } from "@/lib/i18n";
import { getToolBySlug } from "@/tools/registry";

type ToolRunnerProps = {
  slug: string;
  locale?: Locale;
};

export function ToolRunner({ slug, locale = "ja" }: ToolRunnerProps) {
  const tool = getToolBySlug(slug);

  const ToolComponent = useMemo(() => {
    if (!tool) return null;
    return lazy(tool.loadComponent);
  }, [tool]);

  if (!tool || !ToolComponent) {
    return (
      <p className="text-sm text-red-600">
        {locale === "en" ? "Tool not found." : "ツールが見つかりません。"}
      </p>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="flex min-h-[200px] items-center justify-center text-sm text-[var(--color-muted)]">
          {locale === "en" ? "Loading tool…" : "ツールを読み込み中..."}
        </div>
      }
    >
      <ToolComponent locale={locale} />
    </Suspense>
  );
}
