import { getPublishedArticles, type ArticleMeta } from "@/lib/articles";

// Words that appear in almost every slug and say nothing about the topic.
const STOP_WORDS = new Set([
  "why", "do", "does", "are", "is", "the", "a", "an", "so", "in", "on", "of", "to",
  "and", "or", "at", "for", "with", "when", "what", "you", "your", "their", "there",
  "japan", "japanese", "people", "often", "still", "many", "much", "every", "rarely",
  "should", "have", "has", "feel", "different", "surprisingly", "even", "after",
]);

function topicWords(slug: string): Set<string> {
  return new Set(slug.split("-").filter((word) => word.length > 2 && !STOP_WORDS.has(word)));
}

function normalizedTags(meta: ArticleMeta): Set<string> {
  return new Set(
    (meta.tags ?? [])
      .map((tag) => tag.toLowerCase().trim())
      .filter((tag) => tag && tag !== "everyday japan"),
  );
}

function normalizedCategory(category: string | undefined): string {
  const value = (category ?? "").toLowerCase().trim();
  return value === "daily life" ? "everyday life" : value;
}

/**
 * Picks the published articles closest to this one, so every article links
 * to a few others on the same topic and crawlers can reach the whole archive.
 */
export function getRelatedArticles(slug: string, limit = 4): ArticleMeta[] {
  const articles = getPublishedArticles();
  const current = articles.find((article) => article.slug === slug);
  if (!current) return [];

  const words = topicWords(current.slug);
  const tags = normalizedTags(current);
  const category = normalizedCategory(current.category);

  return articles
    .filter((article) => article.slug !== slug)
    .map((article) => {
      let score = 0;
      for (const word of topicWords(article.slug)) if (words.has(word)) score += 2;
      for (const tag of normalizedTags(article)) if (tags.has(tag)) score += 3;
      if (normalizedCategory(article.category) === category) score += 1;
      return { article, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.article.published_at.localeCompare(a.article.published_at))
    .slice(0, limit)
    .map(({ article }) => article);
}
