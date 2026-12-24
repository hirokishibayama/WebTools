import type { NextConfig } from "next";

// Old article URLs that Google saw before the slugs were finalized.
// Each one now points permanently at the article that replaced it.
const LEGACY_ARTICLE_REDIRECTS: Array<[string, string]> = [
  ["why-japanese-streets-have-no-trash-cans", "why-japanese-streets-often-have-no-trash-cans"],
  ["why-japanese-people-take-off-everywhere", "why-japanese-people-take-off-their-shoes-everywhere"],
  ["why-japanese-homes-feel-from-western-homes", "why-japanese-homes-feel-different-from-western-homes"],
  ["why-japanese-convenience-stores-feel-different", "why-japanese-convenience-stores-feel-so-different"],
  // Near-duplicate articles merged into one stronger page each (Dec 2026).
  ["do-japanese-people-bow-to-their-friends", "why-japanese-people-bow-instead-of-shaking-hands"],
  ["do-japanese-people-still-bow-every-day", "why-japanese-people-bow-instead-of-shaking-hands"],
  ["why-japanese-people-bow-when-saying-sorry", "why-japanese-people-bow-instead-of-shaking-hands"],
  ["why-japanese-people-bow-when-saying-thank-you", "why-japanese-people-bow-instead-of-shaking-hands"],
  ["why-japanese-people-bow-while-on-the-phone", "why-japanese-people-bow-instead-of-shaking-hands"],
  ["do-japanese-people-shake-hands-with-foreigners", "what-should-you-do-when-a-japanese-person-bows-to-you"],
  ["why-japanese-people-still-wear-masks-after-covid", "why-japanese-people-wear-masks-even-when-not-sick"],
  ["why-japanese-convenience-stores-have-so-many-services", "why-japanese-convenience-stores-feel-so-different"],
];

// The site moved from the shared vercel.app address to its own domain (Dec 2026).
// Every request to the old production host goes permanently to the same path on
// the new domain, so Google can move its signals over (Search Console change of address).
// These use an explicit 301 rather than Next.js's default 308 for `permanent`,
// because Search Console's change of address check asks for 301 redirects.
const OLD_HOST = "everyday-japan.vercel.app";
const NEW_ORIGIN = "https://everyday-japan.jp";
const onOldHost = [{ type: "host" as const, value: OLD_HOST }];

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  async redirects() {
    return [
      // Old host + legacy slug: go straight to the final page in one hop.
      ...LEGACY_ARTICLE_REDIRECTS.map(([from, to]) => ({
        source: `/${from}`,
        has: onOldHost,
        destination: `${NEW_ORIGIN}/${to}`,
        statusCode: 301,
      })),
      {
        source: "/:path*",
        has: onOldHost,
        destination: `${NEW_ORIGIN}/:path*`,
        statusCode: 301,
      },
      ...LEGACY_ARTICLE_REDIRECTS.map(([from, to]) => ({
        source: `/${from}`,
        destination: `/${to}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
