// src/app/dashboard/my-bookings/page.tsx
"use client";

import { useEffect, useState } from "react";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const demoUserId = "user1"; // replace with real firebase uid later

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/bookings/${demoUserId}`);
        const data = await res.json();
        setBookings(Array.isArray(data) ? data : []);
      } catch (e) {
        setBookings([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-semibold mb-4">My Bookings</h1>
      {loading ? <div>Loading…</div> : (
        bookings.length === 0 ? (
          <div className="text-sm text-slate-500">You have no bookings yet.</div>
        ) : (
          <ul className="space-y-3">
            {bookings.map(b => (
              <li key={b.id} className="border p-3 rounded">
                <div className="font-medium">Booking {b.id}</div>
                <div className="text-sm">Ticket: {b.ticket_number} • Status: {b.status}</div>
              </li>
            ))}
          </ul>
        )
      )}
    </main>
  );
}
