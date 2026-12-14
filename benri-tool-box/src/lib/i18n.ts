export type Locale = "ja" | "en";

/** Path prefix for a locale ("" for Japanese, "/en" for English). */
export function localePrefix(locale: Locale): string {
  return locale === "en" ? "/en" : "";
}

export function localeFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return "ja";
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ja";
}

export const NUMBER_LOCALE: Record<Locale, string> = {
  ja: "ja-JP",
  en: "en-US",
};
