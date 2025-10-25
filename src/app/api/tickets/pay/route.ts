import { prisma } from "../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { bookingId, amount } = body;

    // 1️⃣ Verify booking exists
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { ticket: true },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    // 2️⃣ Create payment record
    const payment = await prisma.payment.create({
      data: {
        bookingId,
        amount,
        transactionId: `TXN-${Date.now()}`,
        status: "paid",
      },
    });

    // 3️⃣ Update ticket status to "available"
    await prisma.ticket.update({
      where: { id: booking.ticketId },
      data: { status: "available" },
    });

    // 4️⃣ Return success with redirect instruction
    return NextResponse.json({
      success: true,
      redirectUrl: "/dashboard",
      payment,
    });
  } catch (error) {
    console.error("Error creating payment:", error);
    return NextResponse.json({ error: "Failed to create payment" }, { status: 500 });
  }
}
