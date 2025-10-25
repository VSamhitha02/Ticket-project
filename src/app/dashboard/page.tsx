// src/app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import DarkModeToggle from "@/components/DarkModeToggle";

type Ticket = {
  id: number;
  ticketNumber?: string;
  name: string;
  description?: string;
  status?: string;
  createdAt?: string;
};
type Booking = { id: number; ticket: Ticket; bookingDate: string; status?: string };

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [mounted, setMounted] = useState(false); // avoid hydration issues
  const [available, setAvailable] = useState<Ticket[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // mount guard
  useEffect(() => {
    setMounted(true);
  }, []);

  // debug logging
  useEffect(() => {
    console.log("Dashboard auth state:", { loading, user });
  }, [loading, user]);

  // load data only when mounted, auth finished, and user exists
  useEffect(() => {
    if (!mounted) return;
    if (loading) return; // wait until auth resolves
    if (!user) {
      // not logged in — redirect to login
      router.push("/login");
      return;
    }

    // user exists and auth finished — load data
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, loading, user]);

  async function load() {
    setBusy(true);
    setError(null);
    try {
      // fetch available tickets
      const avRes = await fetch("/api/tickets?status=available");
      if (!avRes.ok) {
        const txt = await avRes.text();
        throw new Error(`Failed to fetch tickets: ${txt}`);
      }
      const avJson = await avRes.json();
      setAvailable(Array.isArray(avJson) ? avJson : []);

      // fetch bookings by user email
      if (user?.email) {
        const bRes = await fetch(`/api/bookings?userEmail=${encodeURIComponent(user.email)}`);
        if (!bRes.ok) {
          const txt = await bRes.text();
          console.error("Bookings fetch failed", txt);
          // don't throw here; just show empty bookings
          setBookings([]);
        } else {
          const bJson = await bRes.json();
          setBookings(Array.isArray(bJson) ? bJson : []);
        }
      } else {
        setBookings([]);
      }
    } catch (err: any) {
      console.error("Dashboard load error:", err);
      setError(err?.message ?? String(err));
    } finally {
      setBusy(false);
    }
  }

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      alert("Logout failed. Check console.");
    }
  };

  // while waiting for client mount or auth init
  if (!mounted) return <div className="p-8">Loading...</div>;
  if (loading) return <div className="p-8">Loading...</div>;
  if (!user) return <div className="p-8">Redirecting to login…</div>;

  return (
    <div className="p-8 max-w-5xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 transition-colors">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex items-center gap-4">
          <DarkModeToggle />
          <div className="text-sm text-gray-600 dark:text-gray-300">
            Logged in as: <span className="font-medium">{user?.email ?? "guest"}</span>
          </div>
          <button
            onClick={handleLogout}
            className="ml-2 px-3 py-2 rounded bg-red-500 hover:bg-red-600 text-white text-sm"
          >
            Logout
          </button>
        </div>
      </header>

      {error && <div className="mb-4 text-red-600 dark:text-red-400">Error: {error}</div>}

      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3">MY BOOKINGS</h2>
        {!bookings?.length ? (
          <div className="text-gray-500 dark:text-gray-400">No bookings yet.</div>
        ) : (
          <div className="space-y-3">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="bg-white dark:bg-gray-800 p-4 rounded shadow flex justify-between items-center transition"
              >
                <div>
                  <div className="text-sm text-blue-700 dark:text-blue-400 font-mono">
                    {b.ticket.ticketNumber ?? `#${b.ticket.id}`}
                  </div>
                  <div className="font-semibold">{b.ticket.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-300">{b.ticket.description}</div>
                  <div className="text-xs text-gray-400 dark:text-gray-400 mt-1">
                    Booked: {new Date(b.bookingDate).toLocaleString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{b.status ?? "booked"}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">AVAILABLE TICKETS</h2>
          <Link href="/tickets" className="text-sm text-indigo-600 dark:text-indigo-400 underline">
            See all
          </Link>
        </div>

        {busy ? (
          <div>Loading available tickets...</div>
        ) : available.length === 0 ? (
          <div className="text-gray-500 dark:text-gray-400">No tickets available.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {available.map((t) => (
              <div
                key={t.id}
                className="bg-white dark:bg-gray-800 p-4 rounded shadow flex justify-between items-center transition"
              >
                <div>
                  <div className="font-mono text-sm text-blue-700 dark:text-blue-400">{t.ticketNumber}</div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-300">{t.description}</div>
                </div>
                <div>
                  <Link href={`/tickets/${t.id}`}>
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded transition">
                      Book
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
