// src/app/api/tickets/book/route.ts
import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";

export async function POST(req: Request) {
  try {
    const { ticketId, userEmail } = await req.json();

    if (!ticketId || !userEmail) {
      return NextResponse.json({ error: "ticketId and userEmail required" }, { status: 400 });
    }

    // find or create user by email
    let user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) {
      user = await prisma.user.create({ data: { email: userEmail } });
    }

    //availability
    const ticket = await prisma.ticket.findUnique({ where: { id: Number(ticketId) } });
    if (!ticket) return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    if (ticket.status !== "available") return NextResponse.json({ error: "Ticket not available" }, { status: 400 });

    // booking and update
    const booking = await prisma.$transaction(async (tx) => {
      const b = await tx.booking.create({
        data: {
          userId: user!.id,
          ticketId: ticket.id,
        },
        include: { ticket: true },
      });
      await tx.ticket.update({ where: { id: ticket.id }, data: { status: "booked" } });
      return b;
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (err: any) {
    console.error("POST /api/tickets/book error:", err);
    return NextResponse.json({ error: err.message ?? "Server error" }, { status: 500 });
  }
}
