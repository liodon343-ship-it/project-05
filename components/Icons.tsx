import { KBIcon } from "@/lib/types";

type Props = { className?: string };

export function WifiIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M2 8.5C7.5 3.5 16.5 3.5 22 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5.5 12.5C9.4 9 14.6 9 18.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M9 16.3C10.9 14.6 13.1 14.6 15 16.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="19.3" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function PrinterIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M6 8.5V4h12v4.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="4" y="8.5" width="16" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="7" y="13" width="10" height="7" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="11.2" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function LockIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="5" y="11" width="14" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 11V8a4 4 0 018 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="15.3" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function MonitorIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3.5" y="4.5" width="17" height="11.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 20.5h6M12 16v4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MailIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4.5 7L12 12.5 19.5 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CpuIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="7" y="7" width="10" height="10" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="10" y="10" width="4" height="4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9 3.5v2.3M15 3.5v2.3M9 18.2v2.3M15 18.2v2.3M3.5 9v2.3M3.5 12.7v2.3M20.5 9v2.3M20.5 12.7v2.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ProjectorIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2.5" y="9" width="13" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="9" cy="12.5" r="2.1" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15.5 11l6-3v9l-6-3" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function HelpIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.6 9.5a2.4 2.4 0 114 1.8c-.7.6-1.6 1-1.6 2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="16.7" r="1" fill="currentColor" />
    </svg>
  );
}

export function PlayIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 8.5l6 3.5-6 3.5v-7z" fill="currentColor" />
    </svg>
  );
}

export function TicketIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M3 9a2 2 0 012-2h14a2 2 0 012 2v1.2a1.6 1.6 0 000 3.2V15a2 2 0 01-2 2H5a2 2 0 01-2-2v-1.6a1.6 1.6 0 000-3.2V9z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14.5 7.5v9" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 2" />
    </svg>
  );
}

export function BookIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 5.5a1.5 1.5 0 011.5-1.5H11v15H5.5A1.5 1.5 0 014 17.5v-12z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M20 5.5A1.5 1.5 0 0018.5 4H13v15h5.5a1.5 1.5 0 001.5-1.5v-12z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function GaugeIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 15.5a8 8 0 1116 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 15.5l3.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function BotIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="4.5" y="8.5" width="15" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 8.5V5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="4.3" r="1.1" fill="currentColor" />
      <circle cx="9" cy="13.3" r="1.2" fill="currentColor" />
      <circle cx="15" cy="13.3" r="1.2" fill="currentColor" />
      <path d="M9.5 16.3h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function iconFor(icon: KBIcon, className?: string) {
  switch (icon) {
    case "wifi": return <WifiIcon className={className} />;
    case "printer": return <PrinterIcon className={className} />;
    case "lock": return <LockIcon className={className} />;
    case "monitor": return <MonitorIcon className={className} />;
    case "mail": return <MailIcon className={className} />;
    case "cpu": return <CpuIcon className={className} />;
    case "projector": return <ProjectorIcon className={className} />;
    default: return <HelpIcon className={className} />;
  }
}
