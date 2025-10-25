// src/components/MyBookings.tsx
import React from "react";

export default function MyBookings({ bookings }: { bookings: any[] }) {
  if (!bookings || bookings.length === 0) return <div className="text-sm text-slate-500">You have no bookings yet.</div>;
  return (
    <ul className="space-y-3">
      {bookings.map(b => (
        <li key={b.id} className="border p-3 rounded bg-white">
          <div className="font-medium">Booking: {b.id}</div>
          <div className="text-sm">Ticket: {b.ticket_number} • Status: {b.status}</div>
        </li>
      ))}
    </ul>
  );
}
