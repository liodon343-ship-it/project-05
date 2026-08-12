import { NextRequest, NextResponse } from "next/server";
import { addTicket, generateTicketId, getTickets } from "@/lib/store";
import { Ticket } from "@/lib/types";

export async function GET() {
  const tickets = await getTickets();
  return NextResponse.json({ tickets });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const required = ["name", "contact", "category", "priority", "subject", "description"];
  for (const field of required) {
    if (!body[field] || String(body[field]).trim() === "") {
      return NextResponse.json(
        { error: `Missing required field: ${field}` },
        { status: 400 }
      );
    }
  }

  const now = new Date().toISOString();
  const ticket: Ticket = {
    id: generateTicketId(),
    name: body.name,
    department: body.department || "",
    contact: body.contact,
    category: body.category,
    priority: body.priority,
    subject: body.subject,
    description: body.description,
    status: "open",
    triedSelfHelp: Boolean(body.triedSelfHelp),
    matchedArticleId: body.matchedArticleId || undefined,
    createdAt: now,
    updatedAt: now,
  };

  await addTicket(ticket);
  return NextResponse.json({ ticket }, { status: 201 });
}
