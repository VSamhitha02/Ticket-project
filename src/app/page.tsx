// src/app/page.tsx
import React from 'react';
import {prisma} from '../../lib/prisma';
import type { Ticket } from '@prisma/client';

export default async function HomePage() {
  const tickets: Ticket[] = await prisma.ticket.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">Tickets</h1>
      <ul className="space-y-3">
        {tickets.map((t) => (
          <li key={t.id} className="p-4 border rounded shadow-sm">
            
            
            <p className="text-gray-500 text-sm">Status: {t.status}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
