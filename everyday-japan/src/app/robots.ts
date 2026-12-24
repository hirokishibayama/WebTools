import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://everyday-japan.jp";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/os", "/review/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
