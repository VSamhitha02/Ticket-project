// src/app/payment/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function PaymentPage() {
  const router = useRouter();
  const params = useSearchParams();
  const initialTicket = params.get("ticket") ?? "";
  const [ticketNumber, setTicketNumber] = useState(initialTicket);
  const [ticket, setTicket] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialTicket) {
      (async () => {
        setLoading(true);
        try {
          const res = await fetch(`/api/tickets?number=${encodeURIComponent(initialTicket)}`);
          if (res.ok) {
            const json = await res.json();
            setTicket(json);
          }
        } catch (_) {}
        setLoading(false);
      })();
    }
  }, [initialTicket]);

  async function searchTicket() {
    if (!ticketNumber) return alert("Enter ticket number");
    setLoading(true);
    try {
      const res = await fetch(`/api/tickets?number=${encodeURIComponent(ticketNumber)}`);
      const json = await res.json();
      if (!json) {
        setTicket(null);
        alert("Not found");
      } else {
        setTicket(json);
      }
    } catch (err: any) {
      alert(String(err.message || err));
      setTicket(null);
    } finally {
      setLoading(false);
    }
  }

  async function bookTicket() {
    if (!ticket) return alert("Search/select a ticket first");
    const userId = "user1"; //user
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticketNumber: ticket.ticket_number, userId, quantity: 1, payment: { method: "UPI", paid: true } }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Booking failed");
      alert("Booked! " + ticket.ticket_number);
      router.push("/dashboard");
    } catch (err: any) {
      alert(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-xl font-semibold mb-4">Payment</h1>

      <div className="mb-4">
        <label className="text-sm block mb-1">Ticket number</label>
        <div className="flex gap-2">
          <input value={ticketNumber} onChange={(e) => setTicketNumber(e.target.value)} className="flex-1 border px-3 py-2 rounded" />
          <button onClick={searchTicket} className="px-4 py-2 bg-sky-600 text-white rounded" disabled={loading}>Search</button>
        </div>
      </div>

      {loading && <div>Loading…</div>}

      {ticket ? (
        <div className="border p-4 rounded">
          <div className="font-semibold mb-2">{ticket.ticket_number}</div>
          <div className="text-sm">Price: ₹{ticket.price}</div>
          <div className="text-sm">Status: {ticket.status}</div>
          <div className="mt-4 flex gap-2">
            <button onClick={bookTicket} className="px-4 py-2 bg-green-600 text-white rounded" disabled={ticket.status !== "available" || loading}>Pay & Book</button>
            <button onClick={() => router.back()} className="px-4 py-2 border rounded">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="text-sm text-slate-500">Search a ticket to show details and book it.</div>
      )}
    </main>
  );
}
