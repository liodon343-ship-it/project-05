"use client";

import { useEffect, useState } from "react";
import { Ticket } from "@/lib/types";

export default function TopStrip() {
  const [tickets, setTickets] = useState<Ticket[] | null>(null);

  useEffect(() => {
    fetch("/api/tickets")
      .then((r) => r.json())
      .then((d) => setTickets(d.tickets))
      .catch(() => setTickets([]));
  }, []);

  const open = tickets?.filter((t) => t.status === "open").length ?? null;
  const inProgress = tickets?.filter((t) => t.status === "in_progress").length ?? null;

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[var(--text-muted)] mb-10">
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--teal)]" />
        SYSTEM ONLINE
      </span>
      <span>
        QUEUE: {open === null ? "—" : open} open
        {inProgress !== null && inProgress > 0 ? ` · ${inProgress} in progress` : ""}
      </span>
    </div>
  );
}
