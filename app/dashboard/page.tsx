import Dashboard from "@/components/Dashboard";

export const metadata = { title: "ICT Dashboard — ICT Helpdesk" };

export default function DashboardPage() {
  return (
    <div className="px-6 md:px-12 py-8 md:py-12 pb-16">
      <header className="mb-8 max-w-2xl">
        <p className="font-mono text-xs tracking-wide text-[var(--accent)] mb-3">
          ICT UNIT ONLY
        </p>
        <h1 className="font-display text-3xl md:text-[34px] font-semibold leading-tight">
          Ticket queue
        </h1>
        <p className="text-[var(--text-muted)] mt-2">
          Everything that made it past the assistant. Update status as you work through it.
        </p>
      </header>
      <Dashboard />
    </div>
  );
}
