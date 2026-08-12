"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BotIcon, BookIcon, TicketIcon, GaugeIcon } from "./Icons";

const NAV = [
  { href: "/", label: "Assistant", icon: BotIcon },
  { href: "/knowledge-base", label: "Guides", icon: BookIcon },
  { href: "/submit", label: "Ticket", icon: TicketIcon },
  { href: "/dashboard", label: "ICT", icon: GaugeIcon },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden sticky bottom-0 z-20 flex border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur">
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex-1 flex flex-col items-center gap-1 py-2.5 text-[11px] ${
              active ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
            }`}
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
