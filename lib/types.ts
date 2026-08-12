export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "urgent";

export type TicketCategory =
  | "Network & Wi-Fi"
  | "Hardware"
  | "Software & Accounts"
  | "Printing"
  | "Classroom AV"
  | "Email"
  | "Other";

export interface Ticket {
  id: string;
  name: string;
  department: string;
  contact: string;
  category: TicketCategory;
  priority: TicketPriority;
  subject: string;
  description: string;
  status: TicketStatus;
  triedSelfHelp: boolean;
  matchedArticleId?: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface KBArticle {
  id: string;
  title: string;
  category: TicketCategory;
  summary: string;
  keywords: string[];
  steps: string[];
  icon: KBIcon;
  videoQuery: string;
}

export type KBIcon =
  | "wifi"
  | "printer"
  | "lock"
  | "monitor"
  | "mail"
  | "cpu"
  | "projector"
  | "help";
