// src/app/dashboard/available/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TicketCard from "../../../components/ticketcard";

type Ticket = {
  id?: number | string;
  ticket_number?: string;
  name?: string;
  description?: string;
  price?: number;
  available?: number;
  status?: string;
};

async function safeFetchJson(url: string) {
  try {
    const res = await fetch(url);
    const text = await res.text();
    if (!text) return null;
    if (text.trim().startsWith("<")) throw new Error("Server returned HTML");
    return JSON.parse(text);
  } catch (err) {
    console.error("fetch error", url, err);
    return null;
  }
}

export default function AvailablePage() {
  const router = useRouter();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [filtered, setFiltered] = useState<Ticket[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await safeFetchJson("/api/tickets");
      if (!cancelled) {
        setTickets(Array.isArray(data) ? data : []);
        setFiltered(Array.isArray(data) ? data : []);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setFiltered(tickets);
      return;
    }
    setFiltered(
      tickets.filter(t =>
        String(t.ticket_number ?? "").toLowerCase().includes(q) ||
        String(t.name ?? "").toLowerCase().includes(q)
      )
    );
  }, [query, tickets]);

  function goToPayment(ticket: Ticket) {
    const id = ticket.ticket_number ?? ticket.id;
    router.push(`/payment?ticket=${encodeURIComponent(String(id))}`);
  }

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-center mb-6">Welcome, user1</h1>

        <div className="flex justify-center mb-8 gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter at least 4 digits"
            className="px-4 py-2 border rounded-md w-64"
          />
          <button onClick={() => { /* search is reactive */ }} className="px-4 py-2 border rounded-md">Search</button>
        </div>

        {loading ? (
          <div className="text-center">Loading tickets…</div>
        ) : (
          <div className="flex flex-wrap justify-center gap-6">
            {filtered.map((t) => (
              <div key={String(t.ticket_number ?? t.id)} className="w-56">
                <TicketCard ticket={t} onBook={goToPayment} />
              </div>
            ))}
          </div>
        )}

        {/* bottom row centered */}
        <div className="mt-10 flex justify-center gap-6">
          {/** show a few highlighted cards in center if you want - optional */}
        </div>
      </div>
    </main>
  );
}
