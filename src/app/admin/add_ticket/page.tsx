"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminAddTicketPage() {
  const [ticketNumber, setTicketNumber] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("available");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticketNumber, name, description, status }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error ?? "Create failed");
      router.push("/tickets");
    } catch (err: any) {
      alert(err.message || "Create failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Add Ticket (Admin)</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
        <label className="block mb-1">Ticket Number (optional)</label>
        <input value={ticketNumber} onChange={(e) => setTicketNumber(e.target.value)} className="w-full border p-2 mb-3" />
        <label className="block mb-1">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full border p-2 mb-3" />
        <label className="block mb-1">Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border p-2 mb-3" />
        <label className="block mb-1">Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border p-2 mb-4">
          <option value="available">available</option>
          <option value="booked">booked</option>
          <option value="paid">paid</option>
        </select>
        <button disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded">{loading ? "Saving..." : "Save Ticket"}</button>
      </form>
    </div>
  );
}
