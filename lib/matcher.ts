import { KB_ARTICLES } from "./kb-data";
import { KBArticle } from "./types";

/**
 * Very small, dependency-free keyword scorer.
 * Good enough to triage common ICT requests before a human ever sees them.
 * Swap this out for a real NLP / LLM call later without touching the UI.
 */
export function matchArticles(query: string, limit = 3): KBArticle[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const scored = KB_ARTICLES.map((article) => {
    let score = 0;
    for (const kw of article.keywords) {
      if (q.includes(kw)) {
        score += kw.split(" ").length; // multi-word keyword hits count more
      }
    }
    if (article.title.toLowerCase().includes(q)) score += 3;
    return { article, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.article);
}
