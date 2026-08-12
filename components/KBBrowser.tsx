"use client";

import { useMemo, useState } from "react";
import { KB_ARTICLES, CATEGORIES } from "@/lib/kb-data";
import { iconFor, PlayIcon } from "./Icons";

export default function KBBrowser() {
  const [category, setCategory] = useState<string>("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      category === "All"
        ? KB_ARTICLES
        : KB_ARTICLES.filter((a) => a.category === category),
    [category]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-1.5 mb-6">
        {["All", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              category === c
                ? "border-[var(--accent)]/60 text-[var(--accent)] bg-[var(--accent-soft,#f2a93b1a)]"
                : "border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {filtered.map((article) => {
          const isOpen = expanded === article.id;
          return (
            <div
              key={article.id}
              className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden ${
                isOpen ? "sm:col-span-2" : ""
              }`}
            >
              <button
                onClick={() => setExpanded(isOpen ? null : article.id)}
                className="w-full flex items-start gap-3.5 px-5 py-4 text-left hover:bg-[var(--surface-2)]/60 transition-colors"
              >
                <div className="h-10 w-10 shrink-0 rounded-lg bg-[var(--teal-soft,#3fb8af1a)] text-[var(--teal)] flex items-center justify-center">
                  {iconFor(article.icon, "h-5 w-5")}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mb-0.5">
                    {article.category}
                  </div>
                  <div className="font-medium text-[15px] leading-snug">{article.title}</div>
                  <div className="text-sm text-[var(--text-muted)] mt-0.5">
                    {article.summary}
                  </div>
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 border-t border-[var(--border)]">
                  <ol className="space-y-2.5 mt-4 max-w-2xl">
                    {article.steps.map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm">
                        <span className="font-mono text-xs text-[var(--accent)] mt-0.5 shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[var(--text)]/90">{step}</span>
                      </li>
                    ))}
                  </ol>
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                      article.videoQuery
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--teal)] hover:underline"
                  >
                    <PlayIcon className="h-4 w-4" />
                    Watch a video walkthrough
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
