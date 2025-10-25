// src/lib/demoData.ts
export type DemoTicket = {
  id: number;
  ticket_number: string;
  name: string;
  description?: string;
  price: number;
  available: number;
  status: "available" | "booked";
};

export type DemoBooking = {
  id: number;
  ticket_id: number;
  ticket_number: string;
  user_id: string;
  quantity: number;
  status: string;
  created_at: string;
};

export const TICKETS: DemoTicket[] = [
  { id: 1, ticket_number: "100001", name: "Lucky Draw A", description: "Small run — 100 tickets", price: 100, available: 100, status: "available" },
  { id: 2, ticket_number: "100002", name: "Lucky Draw B", description: "Medium run — 50 tickets", price: 200, available: 50, status: "available" },
  { id: 3, ticket_number: "100003", name: "Fast Luck C", description: "Demo", price: 150, available: 0, status: "booked" },
  { id: 4, ticket_number: "100004", name: "VIP Draw", description: "Demo", price: 500, available: 2, status: "available" },
  { id: 5, ticket_number: "100005", name: "Early Bird", description: "Demo", price: 80, available: 3, status: "available" },
  { id: 6, ticket_number: "100006", name: "Lucky Dip 1", description: "Demo", price: 60, available: 1, status: "available" },
  { id: 7, ticket_number: "100007", name: "Lucky Dip 2", description: "Demo", price: 60, available: 0, status: "booked" },
  { id: 8, ticket_number: "100008", name: "Weekly Prize", description: "Demo", price: 120, available: 1, status: "available" },
  { id: 9, ticket_number: "100009", name: "Mega Draw", description: "Demo", price: 1000, available: 0, status: "booked" },
  { id: 10, ticket_number: "100010", name: "Mini Draw", description: "Demo", price: 40, available: 1, status: "available" },
  { id: 11, ticket_number: "100011", name: "Surprise", description: "Demo", price: 30, available: 1, status: "available" },
];

export let BOOKINGS: DemoBooking[] = [
  { id: 101, ticket_id: 1, ticket_number: "100001", user_id: "user1", quantity: 1, status: "paid", created_at: new Date().toISOString() },
  { id: 102, ticket_id: 1, ticket_number: "100001", user_id: "user1", quantity: 1, status: "paid", created_at: new Date().toISOString() },
  { id: 103, ticket_id: 2, ticket_number: "100002", user_id: "user1", quantity: 1, status: "paid", created_at: new Date().toISOString() },
];

export function nextBookingId() {
  const max = BOOKINGS.reduce((m, b) => Math.max(m, b.id), 100);
  return max + 1;
}
