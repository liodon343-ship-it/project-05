import fs from "fs";
import path from "path";
import { Ticket } from "./types";

const KV_URL = process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN;
const TICKETS_KEY = "ict:tickets";

// On Vercel the project folder is read-only, so fall back to /tmp there.
// /tmp is fine for local demos but is NOT durable across deployments/instances —
// see README for connecting Vercel KV (2-minute setup) for real persistence.
const LOCAL_FILE = process.env.VERCEL
  ? "/tmp/ict-tickets.json"
  : path.join(process.cwd(), "data", "tickets.json");

function readLocal(): Ticket[] {
  try {
    const raw = fs.readFileSync(LOCAL_FILE, "utf-8");
    return JSON.parse(raw) as Ticket[];
  } catch {
    return [];
  }
}

function writeLocal(tickets: Ticket[]) {
  fs.mkdirSync(path.dirname(LOCAL_FILE), { recursive: true });
  fs.writeFileSync(LOCAL_FILE, JSON.stringify(tickets, null, 2), "utf-8");
}

async function kvGet(): Promise<Ticket[]> {
  const res = await fetch(`${KV_URL}/get/${TICKETS_KEY}`, {
    headers: { Authorization: `Bearer ${KV_TOKEN}` },
    cache: "no-store",
  });
  if (!res.ok) return [];
  const data = await res.json();
  if (!data.result) return [];
  try {
    return JSON.parse(data.result) as Ticket[];
  } catch {
    return [];
  }
}

async function kvSet(tickets: Ticket[]) {
  await fetch(`${KV_URL}/set/${TICKETS_KEY}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${KV_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(JSON.stringify(tickets)),
  });
}

export const usingKV = Boolean(KV_URL && KV_TOKEN);

export async function getTickets(): Promise<Ticket[]> {
  const tickets = usingKV ? await kvGet() : readLocal();
  return tickets.sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)
  );
}

export async function addTicket(ticket: Ticket): Promise<void> {
  const tickets = usingKV ? await kvGet() : readLocal();
  tickets.push(ticket);
  usingKV ? await kvSet(tickets) : writeLocal(tickets);
}

export async function updateTicket(
  id: string,
  patch: Partial<Ticket>
): Promise<Ticket | null> {
  const tickets = usingKV ? await kvGet() : readLocal();
  const idx = tickets.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  tickets[idx] = {
    ...tickets[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  usingKV ? await kvSet(tickets) : writeLocal(tickets);
  return tickets[idx];
}

export function generateTicketId(): string {
  const now = new Date();
  const stamp = `${String(now.getFullYear()).slice(2)}${String(
    now.getMonth() + 1
  ).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const rand = Math.floor(Math.random() * 9000 + 1000);
  return `TCK-${stamp}-${rand}`;
}
