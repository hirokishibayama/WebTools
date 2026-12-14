import type { NextConfig } from "next";

// Old article URLs that Google saw before the slugs were finalized.
// Each one now points permanently at the article that replaced it.
const LEGACY_ARTICLE_REDIRECTS: Array<[string, string]> = [
  ["why-japanese-streets-have-no-trash-cans", "why-japanese-streets-often-have-no-trash-cans"],
  ["why-japanese-people-take-off-everywhere", "why-japanese-people-take-off-their-shoes-everywhere"],
  ["why-japanese-homes-feel-from-western-homes", "why-japanese-homes-feel-different-from-western-homes"],
  ["why-japanese-convenience-stores-feel-different", "why-japanese-convenience-stores-feel-so-different"],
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
