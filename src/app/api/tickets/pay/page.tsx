// src/app/payment/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function PaymentPage() {
  const [query, setQuery] = useState("");
  const [ticket, setTicket] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const router = useRouter();

  // get firebase user (simple)
  useState(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUserId(u ? u.uid : null);
      if (!u) {
        // if not logged in you may redirect to login
        // router.replace("/login");
      }
    });
    return () => unsub();
  });

  async function searchTicket() {
    if (!query) return alert("Enter ticket number");
    setLoading(true);
    try {
      const res = await fetch(`/api/tickets?number=${encodeURIComponent(query)}`);
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || `HTTP ${res.status}`);
      }
      const json = await res.json();
      if (!json) {
        setTicket(null);
        alert("Ticket not found");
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
    if (!ticket) return alert("Search and select a ticket first");
    if (!userId) return alert("Please login first");
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketNumber: ticket.ticket_number,
          userId,
          payment: { method: "UPI", paid: true }
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Booking failed");
      alert("Booked! Ticket: " + ticket.ticket_number);
      router.push("/dashboard");
    } catch (err: any) {
      alert(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen p-6 flex items-start justify-center">
      <div className="max-w-xl w-full bg-white p-6 rounded shadow">
        <h1 className="text-xl font-semibold mb-4">Search & Book Ticket</h1>

        <div className="mb-4">
          <label className="text-sm block mb-1">Ticket number</label>
          <div className="flex gap-2">
            <input value={query} onChange={(e)=>setQuery(e.target.value)} className="flex-1 border px-3 py-2 rounded" placeholder="Enter ticket number (e.g. 100001)" />
            <button onClick={searchTicket} className="px-4 py-2 bg-sky-600 text-white rounded" disabled={loading}>Search</button>
          </div>
        </div>

        {ticket ? (
          <div className="border p-4 rounded mb-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm text-slate-500">Ticket</div>
                <div className="font-semibold">{ticket.ticket_number}</div>
                <div className="text-sm text-slate-600">Price: ₹{ticket.price}</div>
                <div className="text-sm">Status: <strong>{ticket.status}</strong></div>
              </div>
              <div>
                <button onClick={bookTicket} className="px-4 py-2 bg-green-600 text-white rounded" disabled={ticket.status !== "available" || loading}>
                  {loading ? "Processing..." : (ticket.status === "available" ? "Book" : "Not available")}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-sm text-slate-500">Search by unique ticket number to see its status.</div>
        )}

        <div className="text-xs text-slate-400">Note: this demo simulates payment. Replace with a real payment gateway in production.</div>
      </div>
    </main>
  );
}
