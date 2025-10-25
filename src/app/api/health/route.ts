// src/app/api/tickets/route.ts
import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const number = url.searchParams.get("number"); // ?number=123456
    if (number) {
      // search by ticket_number
      const res = await pool.query(
        "SELECT id, ticket_number, price, status, user_id FROM tickets WHERE ticket_number = $1",
        [number]
      );
      if (res.rowCount === 0) return NextResponse.json(null);
      return NextResponse.json(res.rows[0]);
    }

    // otherwise list available tickets (limit for paging)
    const res = await pool.query(
      "SELECT id, ticket_number, price, status FROM tickets ORDER BY id LIMIT 100"
    );
    return NextResponse.json(res.rows);
  } catch (err: any) {
    console.error("Tickets GET error:", err);
    return NextResponse.json({ error: String(err.message) }, { status: 500 });
  }
}
