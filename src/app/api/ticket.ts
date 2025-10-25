// pages/api/ticket.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../lib/prisma"; // named export exists in lib/prisma

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    try {
      const tickets = await prisma.ticket.findMany({ orderBy: { createdAt: "desc" } });
      return res.status(200).json(tickets);
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === "POST") {
    try {
      const { name, description, userEmail } = req.body;
      if (!name || !description) return res.status(400).json({ error: "missing fields" });

      const ticket = await prisma.ticket.create({
        data: {
          ticketNumber: `TCKT-${Math.floor(1000 + Math.random() * 9000)}`,
          name,
          description,
          userEmail,
        },
      });

      return res.status(201).json(ticket);
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
