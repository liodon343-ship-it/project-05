import KBBrowser from "@/components/KBBrowser";

export const metadata = { title: "Knowledge Base — ICT Helpdesk" };

export default function KnowledgeBasePage() {
  return (
    <div className="px-6 md:px-12 py-8 md:py-12 pb-16">
      <header className="mb-8 max-w-2xl">
        <p className="font-mono text-xs tracking-wide text-[var(--accent)] mb-3">
          GUIDE LIBRARY
        </p>
        <h1 className="font-display text-3xl md:text-[34px] font-semibold leading-tight">
          Learn how to fix it yourself
        </h1>
        <p className="text-[var(--text-muted)] mt-2">
          Step-by-step guides with a video walkthrough for every common issue on
          campus. Browse by category, or use the assistant to jump straight to a fix.
        </p>
      </header>
      <KBBrowser />
    </div>
  );
}
