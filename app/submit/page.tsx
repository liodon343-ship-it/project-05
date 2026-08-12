import { Suspense } from "react";
import TicketForm from "@/components/TicketForm";

export const metadata = { title: "Submit a Ticket — ICT Helpdesk" };

export default function SubmitPage() {
  return (
    <div className="px-6 md:px-12 py-8 md:py-12 pb-16">
      <header className="mb-8 max-w-2xl">
        <p className="font-mono text-xs tracking-wide text-[var(--accent)] mb-3">
          RAISE A TICKET
        </p>
        <h1 className="font-display text-3xl md:text-[34px] font-semibold leading-tight">
          Get a person on it
        </h1>
        <p className="text-[var(--text-muted)] mt-2">
          A few details help the ICT unit route this to the right person immediately.
        </p>
      </header>
      <Suspense fallback={null}>
        <TicketForm />
      </Suspense>
    </div>
  );
}
