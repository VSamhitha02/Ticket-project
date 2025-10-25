"use client";

import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function PaymentPage() {
  const sp = useSearchParams();
  const bookingId = sp.get("bookingId");
  const router = useRouter();
  const [txn, setTxn] = useState("");
  const [loading, setLoading] = useState(false);

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    if (!bookingId) return alert("Missing bookingId");
    setLoading(true);
    try {
      const res = await fetch("/api/tickets/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: Number(bookingId),
          amount: 100.0,
          transactionId: txn || `TXN-${Date.now()}`,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error ?? "Payment failed");
      alert("Payment successful");
      router.push("/dashboard");
    } catch (err: any) {
      alert(err.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Payment</h1>
      <form onSubmit={handlePay} className="bg-white p-6 rounded shadow">
        <label className="block mb-2">Enter your amount</label>
        <input value={txn} onChange={(e) => setTxn(e.target.value)} className="w-full border p-2 mb-4" placeholder="Example: 100" />
        <button className="w-full bg-blue-600 text-white py-2 rounded" disabled={loading}>
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </form>
    </div>
  );
}
