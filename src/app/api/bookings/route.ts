// src/app/api/bookings/route.ts
import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";


//GET /api/bookings
 
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const userEmail = url.searchParams.get("userEmail");
    if (!userEmail) {
      return NextResponse.json({ error: "userEmail required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) {
      return NextResponse.json([], { status: 200 });
    }

    const bookings = await prisma.booking.findMany({
      where: { userId: user.id },
      include: { ticket: true },
      orderBy: { bookingDate: "desc" },
    });

    return NextResponse.json(bookings);
  } catch (err: any) {
    console.error("GET /api/bookings error:", err);
    return NextResponse.json({ error: err.message ?? "Server error" }, { status: 500 });
  }
}

// POST /api/bookings
  // Books a ticket if available.
 

export async function POST(req: Request) {
  try {
    const { userEmail, ticketId } = await req.json();

    if (!userEmail || !ticketId) {
      return NextResponse.json(
        { error: "userEmail and ticketId are required" },
        { status: 400 }
      );
    }

    //Find user
    const user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    //Find ticket
    const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    // Check if ticket already booked
    if (ticket.status === "not available") {
      return NextResponse.json(
        { error: "Ticket already booked" },
        { status: 400 }
      );
    }

    //Create booking
    const booking = await prisma.booking.create({
      data: {
        ticketId: ticket.id,
        userId: user.id,
      },
    });

    //Updating ticket status
    await prisma.ticket.update({
      where: { id: ticket.id },
      data: { status: "not available" },
    });

    return NextResponse.json({ message: "Ticket booked successfully", booking });
  } catch (err: any) {
    console.error("POST /api/bookings error:", err);
    return NextResponse.json({ error: err.message ?? "Server error" }, { status: 500 });
  }
}
