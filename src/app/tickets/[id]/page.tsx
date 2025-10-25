"use client";

import React, { useEffect, useState, use } from "react";  // 👈 note the `use` import
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

type Ticket = {
  id: number;
  ticketNumber: string;
  name: string;
  description?: string;
  status: string;
};

export default function TicketDetail({ params }: { params: Promise<{ id: string }> }) {
  //unwrap params using React.use()
  const { id } = use(params);

  const { user } = useAuth();
  const router = useRouter();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/tickets")
      .then((r) => r.json())
      .then((list: Ticket[]) => {
        const found = list.find((x) => x.id === Number(id));
        setTicket(found ?? null);
      })
      .catch(console.error);
  }, [id]);

  async function handleBook() {
    if (!user?.email) {
      alert("Please login to book");
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/tickets/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticketId: Number(id), userEmail: user.email }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error ?? "Booking failed");
      router.push(`/payment?bookingId=${json.id}`);
    } catch (err: any) {
      alert(err.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  }

  if (!ticket) return <div className="p-8">Loading ticket...</div>;

  return (
    <div className="p-8 max-w-2xl mx-auto bg-white rounded shadow">
      <div className="font-mono text-sm text-blue-700">{ticket.ticketNumber}</div>
      <h1 className="text-2xl font-semibold">{ticket.name}</h1>
      <p className="text-gray-600 mt-2">{ticket.description}</p>
      <div className="mt-4">
        <button
          disabled={loading || ticket.status !== "available"}
          onClick={handleBook}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Booking..." : ticket.status === "available" ? "Book Ticket" : "Not available"}
        </button>
      </div>
    </div>
  );
}
