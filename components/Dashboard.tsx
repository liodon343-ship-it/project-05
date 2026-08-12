"use client";

import { useEffect, useMemo, useState } from "react";
import { Ticket, TicketStatus } from "@/lib/types";

const STATUS_META: Record<TicketStatus, { label: string; color: string; bg: string }> = {
  open: { label: "Open", color: "var(--accent)", bg: "var(--accent-soft, #f2a93b1a)" },
  in_progress: { label: "In progress", color: "var(--teal)", bg: "var(--teal-soft, #3fb8af1a)" },
  resolved: { label: "Resolved", color: "#8fa0ba", bg: "#8fa0ba1a" },
  closed: { label: "Closed", color: "#8fa0ba", bg: "#8fa0ba14" },
};

const STATUS_ORDER: TicketStatus[] = ["open", "in_progress", "resolved", "closed"];

const PRIORITY_COLOR: Record<string, string> = {
  urgent: "var(--danger)",
  high: "var(--accent)",
  medium: "var(--teal)",
  low: "var(--text-muted)",
};

export default function Dashboard() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<TicketStatus | "all">("all");

  async function load() {
    setLoading(true);
    const res = await fetch("/api/tickets", { cache: "no-store" });
    const data = await res.json();
    setTickets(data.tickets ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(id: string, status: TicketStatus) {
    setTickets((ts) => ts.map((t) => (t.id === id ? { ...t, status } : t)));
    await fetch(`/api/tickets/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  }

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: tickets.length };
    for (const s of STATUS_ORDER) c[s] = tickets.filter((t) => t.status === s).length;
    return c;
  }, [tickets]);

  const filtered = useMemo(
    () => (filter === "all" ? tickets : tickets.filter((t) => t.status === filter)),
    [tickets, filter]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-1.5 mb-6">
        {(["all", ...STATUS_ORDER] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              filter === s
                ? "border-[var(--accent)]/60 text-[var(--accent)] bg-[var(--accent-soft,#f2a93b1a)]"
                : "border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            {s === "all" ? "All" : STATUS_META[s].label} · {counts[s] ?? 0}
          </button>
        ))}
      </div>

      {loading && <p className="text-sm text-[var(--text-muted)] font-mono">Loading queue…</p>}

      {!loading && filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-[var(--border)] px-5 py-8 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            No tickets here. Quiet day.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap mb-1">
                  <span className="font-mono text-xs text-[var(--text-muted)]">{t.id}</span>
                  <span
                    className="text-[11px] font-mono px-1.5 py-0.5 rounded"
                    style={{ color: PRIORITY_COLOR[t.priority], background: `${PRIORITY_COLOR[t.priority]}1a` }}
                  >
                    {t.priority.toUpperCase()}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">{t.category}</span>
                  {t.triedSelfHelp && (
                    <span className="text-[11px] text-[var(--text-muted)]">· tried self-help first</span>
                  )}
                </div>
                <div className="font-medium text-[15px]">{t.subject}</div>
                <p className="text-sm text-[var(--text-muted)] mt-1 max-w-xl">{t.description}</p>
                <p className="text-xs text-[var(--text-muted)] mt-2 font-mono">
                  {t.name} · {t.department || "—"} · {t.contact}
                </p>
              </div>

              <select
                value={t.status}
                onChange={(e) => setStatus(t.id, e.target.value as TicketStatus)}
                className="text-xs font-mono px-2.5 py-1.5 rounded-lg border shrink-0"
                style={{
                  color: STATUS_META[t.status].color,
                  background: STATUS_META[t.status].bg,
                  borderColor: "var(--border)",
                }}
              >
                {STATUS_ORDER.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_META[s].label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
