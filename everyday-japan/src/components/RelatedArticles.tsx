import Link from "next/link";
import type { ArticleMeta } from "@/lib/articles";

export function RelatedArticles({ articles }: { articles: ArticleMeta[] }) {
  if (articles.length === 0) return null;

  return (
    <section className="sister-links related-articles" aria-labelledby="related-articles-heading">
      <h2 id="related-articles-heading">Keep reading</h2>
      <ul>
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={`/${article.slug}`}>{article.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
