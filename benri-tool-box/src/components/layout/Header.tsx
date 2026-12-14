"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPathname } from "@/lib/i18n";
import { SITE_NAME, SITE_NAME_EN } from "@/lib/site";

export function Header() {
  const locale = localeFromPathname(usePathname());
  const isEn = locale === "en";
  const prefix = isEn ? "/en" : "";

  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[var(--max-width)] items-center justify-between px-4 sm:px-6">
        <Link
          href={isEn ? "/en" : "/"}
          className="text-lg font-bold tracking-tight text-[var(--color-text)]"
        >
          {isEn ? SITE_NAME_EN : SITE_NAME}
        </Link>
        <nav className="flex items-center gap-6 text-sm text-[var(--color-muted)]">
          <Link href={`${prefix}/tools`} className="transition-colors hover:text-[var(--color-text)]">
            {isEn ? "All tools" : "ツール一覧"}
          </Link>
          {!isEn && (
            <Link href="/guides" className="transition-colors hover:text-[var(--color-text)]">
              使い方ガイド
            </Link>
          )}
          <Link
            href={isEn ? "/" : "/en"}
            hrefLang={isEn ? "ja" : "en"}
            className="transition-colors hover:text-[var(--color-text)]"
          >
            {isEn ? "日本語" : "English"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
