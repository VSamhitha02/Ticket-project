import { prisma } from "../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { ticketId, status } = await req.json();

    if (!ticketId || !status) {
      return NextResponse.json({ error: "ticketId and status required" }, { status: 400 });
    }

    const updated = await prisma.ticket.update({
      where: { id: Number(ticketId) },
      data: { status },
    });

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error("Error updating ticket status:", error);
    return NextResponse.json({ error: "Failed to update ticket" }, { status: 500 });
  }
}
