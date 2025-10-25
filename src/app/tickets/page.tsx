"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";


/** Simple debounce hook */
function useDebounce<T>(value: T, delay = 350) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

type Ticket = {
  id: number;
  ticketNumber?: string;
  name: string;
  description?: string;
  status?: string;
  createdAt?: string;
};

export default function TicketsPage() {
  const [q, setQ] = useState("");
  const debouncedQ = useDebounce(q, 350);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | "available" | "booked">("available");

  const fetchTickets = async (search?: string, status?: string) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search) params.set("q", search);
      if (status && status !== "all") params.set("status", status);
      const res = await fetch("/api/tickets?" + params.toString());
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setTickets(Array.isArray(data) ? data : []);
    } catch (err: any) {
      console.error("fetchTickets error", err);
      setError(err.message ?? "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // initial load
    fetchTickets(debouncedQ, statusFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQ, statusFilter]);

  const clear = () => {
    setQ("");
    fetchTickets("", statusFilter);
  };

  

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3 w-full">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by ticket number, name or description..."
            className="flex-1 border p-2 rounded"
          />
          <button
            onClick={clear}
            className="bg-gray-200 text-gray-800 px-3 py-2 rounded hover:bg-gray-300"
            type="button"
          >
            Clear
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="border p-2 rounded"
          >
            <option value="all">All</option>
            <option value="available">Available</option>
            <option value="booked">Booked</option>
          </select>
        </div>
      </div>

      <div>
        {loading ? (
          <div className="p-6 bg-white rounded shadow text-center">Loading...</div>
        ) : error ? (
          <div className="p-6 bg-red-50 rounded shadow text-red-700">Error: {error}</div>
        ) : tickets.length === 0 ? (
          <div className="p-6 bg-white rounded shadow text-center text-gray-500">No tickets found.</div>
        ) : (
          <div className="grid gap-4">
            {tickets.map((t) => (
              <div key={t.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                <div>
                  <div className="font-mono text-sm text-blue-700">{t.ticketNumber ?? `#${t.id}`}</div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.description}</div>
                  <div className="text-xs text-gray-400 mt-1">Status: {t.status ?? "unknown"}</div>
                </div>
                <div>
                  <Link href={`/tickets/${t.id}`}>
                    <button className="bg-indigo-600 text-white px-3 py-2 rounded">Book</button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
