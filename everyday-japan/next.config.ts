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

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  async redirects() {
    return LEGACY_ARTICLE_REDIRECTS.map(([from, to]) => ({
      source: `/${from}`,
      destination: `/${to}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
