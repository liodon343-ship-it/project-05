import { NextRequest, NextResponse } from "next/server";
import { updateTicket } from "@/lib/store";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  const allowed: Record<string, unknown> = {};
  if (body.status) allowed.status = body.status;
  if (body.notes !== undefined) allowed.notes = body.notes;
  if (body.priority) allowed.priority = body.priority;

  const updated = await updateTicket(id, allowed);
  if (!updated) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }
  return NextResponse.json({ ticket: updated });
}
