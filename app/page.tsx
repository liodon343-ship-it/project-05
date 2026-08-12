import DiagnosticAssistant from "@/components/DiagnosticAssistant";
import TopStrip from "@/components/TopStrip";

export default function Home() {
  return (
    <div className="px-6 md:px-12 py-8 md:py-12 pb-16">
      <TopStrip />
      <DiagnosticAssistant />
    </div>
  );
}
