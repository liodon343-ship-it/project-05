"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { matchArticles } from "@/lib/matcher";
import { KBArticle } from "@/lib/types";
import { iconFor, PlayIcon, HelpIcon } from "./Icons";

const QUICK_TOPICS = [
  "Wi-Fi keeps disconnecting",
  "Forgot my password",
  "Printer is offline",
  "Projector shows no signal",
  "Computer is very slow",
  "Email isn't syncing",
];

type Phase = "idle" | "scanning" | "results";

export default function DiagnosticAssistant() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [results, setResults] = useState<KBArticle[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [resolved, setResolved] = useState<boolean | null>(null);

  function runDiagnostic(text: string) {
    setQuery(text);
    setPhase("scanning");
    setResolved(null);
    setExpanded(null);
    window.setTimeout(() => {
      setResults(matchArticles(text));
      setPhase("results");
    }, 650);
  }

  function goToTicket(matchedId?: string) {
    const params = new URLSearchParams();
    params.set("description", query);
    params.set("triedSelfHelp", "1");
    if (matchedId) params.set("matchedArticleId", matchedId);
    router.push(`/submit?${params.toString()}`);
  }

  return (
    <div className="max-w-3xl">
      <header className="mb-8">
        <p className="font-mono text-xs tracking-wide text-[var(--accent)] mb-3">
          STEP 01 — DESCRIBE THE ISSUE
        </p>
        <h1 className="font-display text-3xl md:text-[34px] font-semibold leading-tight">
          What's going wrong?
        </h1>
        <p className="text-[var(--text-muted)] mt-2 max-w-xl">
          Describe the problem in your own words. The assistant scans the guide library
          for a fix — most issues resolve here, in under two minutes.
        </p>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (query.trim()) runDiagnostic(query);
        }}
        className="relative"
      >
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={3}
          placeholder="e.g. My laptop won't connect to the campus Wi-Fi in the library…"
          className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-[15px] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]/60 outline-none transition-colors"
        />
        <div className="flex items-center justify-between mt-3">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_TOPICS.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => runDiagnostic(t)}
                className="text-xs px-2.5 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)]/50 transition-colors"
              >
                {t}
              </button>
            ))}
          </div>
          <button
            type="submit"
            disabled={!query.trim()}
            className="shrink-0 rounded-lg bg-[var(--accent)] text-[#1a1204] font-semibold text-sm px-5 py-2.5 disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110 transition"
          >
            Run diagnostic
          </button>
        </div>
      </form>

      {phase === "scanning" && (
        <div className="relative overflow-hidden mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-6">
          <div className="scan-line" />
          <div className="flex items-center gap-3">
            <div className="flex items-end gap-0.5 h-5" aria-hidden>
              {[0.4, 1, 0.6, 0.9, 0.5].map((h, i) => (
                <span
                  key={i}
                  className="pulse-bar w-1 rounded-full bg-[var(--accent)]"
                  style={{ height: `${h * 100}%`, animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <span className="font-mono text-sm text-[var(--text-muted)]">
              Scanning guide library…
            </span>
          </div>
        </div>
      )}

      {phase === "results" && (
        <div className="mt-8">
          <p className="font-mono text-xs tracking-wide text-[var(--accent)] mb-3">
            STEP 02 — {results.length ? "SUGGESTED FIXES" : "NO MATCH FOUND"}
          </p>

          {results.length === 0 && (
            <div className="rounded-xl border border-dashed border-[var(--border)] px-5 py-6">
              <p className="text-sm text-[var(--text-muted)] mb-4">
                Nothing in the guide library closely matches that description — this
                one likely needs a person. Raise a ticket and the ICT unit will pick it up.
              </p>
              <button
                onClick={() => goToTicket()}
                className="rounded-lg bg-[var(--accent)] text-[#1a1204] font-semibold text-sm px-5 py-2.5 hover:brightness-110 transition"
              >
                Submit a ticket instead
              </button>
            </div>
          )}

          <div className="space-y-3">
            {results.map((article) => {
              const isOpen = expanded === article.id;
              return (
                <div
                  key={article.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
                >
                  <button
                    onClick={() => setExpanded(isOpen ? null : article.id)}
                    className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-[var(--surface-2)]/60 transition-colors"
                  >
                    <div className="h-10 w-10 shrink-0 rounded-lg bg-[var(--teal-soft,#3fb8af1a)] text-[var(--teal)] flex items-center justify-center">
                      {iconFor(article.icon, "h-5 w-5")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-[15px]">{article.title}</div>
                      <div className="text-sm text-[var(--text-muted)] truncate">
                        {article.summary}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
                      {isOpen ? "hide" : "view fix"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-[var(--border)]">
                      <ol className="space-y-2.5 mt-4">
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

          {results.length > 0 && (
            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 px-5 py-4 flex flex-wrap items-center gap-3 justify-between">
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <HelpIcon className="h-4 w-4" />
                Did one of these solve it?
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setResolved(true)}
                  className={`text-sm px-4 py-2 rounded-lg border transition-colors ${
                    resolved === true
                      ? "border-[var(--teal)] text-[var(--teal)] bg-[var(--teal-soft,#3fb8af1a)]"
                      : "border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  Yes, resolved
                </button>
                <button
                  onClick={() => goToTicket(results[0]?.id)}
                  className="text-sm px-4 py-2 rounded-lg bg-[var(--accent)] text-[#1a1204] font-semibold hover:brightness-110 transition"
                >
                  Still need help → ticket
                </button>
              </div>
            </div>
          )}

          {resolved === true && (
            <p className="mt-4 text-sm text-[var(--teal)] font-medium">
              Great — glad that sorted it. No ticket needed.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
