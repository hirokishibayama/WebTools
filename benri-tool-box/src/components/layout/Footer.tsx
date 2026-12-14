"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPathname } from "@/lib/i18n";
import { SITE_NAME, SITE_NAME_EN } from "@/lib/site";

export function Footer() {
  const isEn = localeFromPathname(usePathname()) === "en";

  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto flex max-w-[var(--max-width)] flex-col gap-3 px-4 py-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {isEn ? SITE_NAME_EN : SITE_NAME}
        </p>
        <div className="flex flex-wrap gap-4">
          {isEn ? (
            <>
              <Link href="/en/tools" className="hover:text-[var(--color-text)]">
                All tools
              </Link>
              <Link href="/en/privacy" className="hover:text-[var(--color-text)]">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-[var(--color-text)]">
                Terms (Japanese)
              </Link>
            </>
          ) : (
            <>
              <Link href="/tools" className="hover:text-[var(--color-text)]">
                ツール一覧
              </Link>
              <Link href="/guides" className="hover:text-[var(--color-text)]">
                使い方ガイド
              </Link>
              <Link href="/privacy" className="hover:text-[var(--color-text)]">
                プライバシー
              </Link>
              <Link href="/terms" className="hover:text-[var(--color-text)]">
                利用規約
              </Link>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
