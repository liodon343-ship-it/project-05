"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BotIcon, BookIcon, TicketIcon, GaugeIcon } from "./Icons";

const NAV = [
  { href: "/", label: "Assistant", icon: BotIcon },
  { href: "/knowledge-base", label: "Knowledge Base", icon: BookIcon },
  { href: "/submit", label: "Submit a Ticket", icon: TicketIcon },
  { href: "/dashboard", label: "ICT Dashboard", icon: GaugeIcon },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)]/60 backdrop-blur">
      <div className="px-6 pt-7 pb-6 border-b border-[var(--border)]">
        <div className="flex items-center gap-2.5">
          <div className="relative h-8 w-8 rounded-md bg-[var(--accent-soft,#f2a93b1a)] border border-[var(--accent)]/40 flex items-center justify-center">
            <span className="font-mono text-[13px] text-[var(--accent)] font-medium">IT</span>
          </div>
          <div>
            <div className="font-display font-semibold text-[15px] leading-tight">ICT Helpdesk</div>
            <div className="text-[11px] text-[var(--text-muted)] font-mono">diagnostic console</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-[var(--accent-soft,#f2a93b1a)] text-[var(--accent)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]"
              }`}
            >
              <Icon className={`h-4.5 w-4.5 shrink-0 ${active ? "" : "opacity-70 group-hover:opacity-100"}`} />
              <span className="font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-6 py-5 border-t border-[var(--border)]">
        <div className="flex items-end gap-0.5 h-6 mb-2" aria-hidden>
          {[0.4, 0.7, 1, 0.55, 0.85].map((h, i) => (
            <span
              key={i}
              className="pulse-bar w-1 rounded-full bg-[var(--teal)]"
              style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>
        <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
          Most issues resolve in under 2 minutes with a guided fix — no ticket needed.
        </p>
      </div>
    </aside>
  );
}
