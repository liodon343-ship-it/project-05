"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { CATEGORIES } from "@/lib/kb-data";
import { Ticket, TicketCategory, TicketPriority } from "@/lib/types";
import { TicketIcon } from "./Icons";

const PRIORITIES: { value: TicketPriority; label: string; hint: string }[] = [
  { value: "low", label: "Low", hint: "Can wait a few days" },
  { value: "medium", label: "Medium", hint: "Slowing you down" },
  { value: "high", label: "High", hint: "Blocking your work" },
  { value: "urgent", label: "Urgent", hint: "Class or exam is affected now" },
];

export default function TicketForm() {
  const params = useSearchParams();
  const [submitted, setSubmitted] = useState<Ticket | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    department: "",
    contact: "",
    category: (CATEGORIES[0] as TicketCategory) ?? "Other",
    priority: "medium" as TicketPriority,
    subject: "",
    description: params.get("description") ?? "",
  });

  const triedSelfHelp = params.get("triedSelfHelp") === "1";
  const matchedArticleId = params.get("matchedArticleId") ?? undefined;

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, triedSelfHelp, matchedArticleId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setSubmitted(data.ticket);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="max-w-lg rounded-xl border border-[var(--teal)]/40 bg-[var(--teal-soft,#3fb8af1a)] px-6 py-7">
        <div className="flex items-center gap-2 text-[var(--teal)] mb-3">
          <TicketIcon className="h-5 w-5" />
          <span className="font-mono text-xs tracking-wide">TICKET RECEIVED</span>
        </div>
        <p className="font-display text-2xl font-semibold mb-1">
          {submitted.id}
        </p>
        <p className="text-sm text-[var(--text-muted)] mb-5">
          Logged as <span className="text-[var(--text)]">{submitted.priority}</span> priority
          under <span className="text-[var(--text)]">{submitted.category}</span>. The ICT unit
          will reach you at {submitted.contact}.
        </p>
        <button
          onClick={() => {
            setSubmitted(null);
            setForm((f) => ({ ...f, subject: "", description: "" }));
          }}
          className="text-sm px-4 py-2 rounded-lg border border-[var(--border)] hover:border-[var(--accent)]/50 transition-colors"
        >
          Submit another ticket
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      {triedSelfHelp && (
        <div className="text-xs font-mono text-[var(--accent)] bg-[var(--accent-soft,#f2a93b1a)] border border-[var(--accent)]/30 rounded-lg px-3.5 py-2.5">
          Carried over from the assistant — the guided fix didn't resolve this.
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Full name">
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="input"
            placeholder="Jane Mushi"
          />
        </Field>
        <Field label="Department / class">
          <input
            value={form.department}
            onChange={(e) => update("department", e.target.value)}
            className="input"
            placeholder="e.g. Civil Engineering, Year 2"
          />
        </Field>
      </div>

      <Field label="Email or phone">
        <input
          required
          value={form.contact}
          onChange={(e) => update("contact", e.target.value)}
          className="input"
          placeholder="you@institution.ac.tz or +255…"
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Category">
          <select
            value={form.category}
            onChange={(e) => update("category", e.target.value as TicketCategory)}
            className="input"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </Field>
        <Field label="Priority">
          <select
            value={form.priority}
            onChange={(e) => update("priority", e.target.value as TicketPriority)}
            className="input"
          >
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label} — {p.hint}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Subject">
        <input
          required
          value={form.subject}
          onChange={(e) => update("subject", e.target.value)}
          className="input"
          placeholder="Short summary of the issue"
        />
      </Field>

      <Field label="Description">
        <textarea
          required
          rows={5}
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          className="input resize-none"
          placeholder="What's happening, when it started, and what you've already tried."
        />
      </Field>

      {error && <p className="text-sm text-[var(--danger)]">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-[var(--accent)] text-[#1a1204] font-semibold text-sm px-5 py-2.5 disabled:opacity-50 hover:brightness-110 transition"
      >
        {submitting ? "Submitting…" : "Submit ticket"}
      </button>

      <style jsx global>{`
        .input {
          width: 100%;
          border-radius: 0.65rem;
          border: 1px solid var(--border);
          background: var(--surface);
          padding: 0.65rem 0.9rem;
          font-size: 14px;
          color: var(--text);
          outline: none;
          transition: border-color 0.15s;
        }
        .input:focus {
          border-color: color-mix(in srgb, var(--accent) 60%, transparent);
        }
        .input::placeholder {
          color: var(--text-muted);
        }
      `}</style>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-mono text-[var(--text-muted)] mb-1.5">
        {label}
      </span>
      {children}
    </label>
  );
}
