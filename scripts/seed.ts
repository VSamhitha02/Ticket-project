// scripts/seed.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.ticket.createMany({
    data: [
      { ticketNumber: "012345", name: "Ticket A", description: "Seat A1", status: "available" },
      { ticketNumber: "543210", name: "Ticket B", description: "Seat B1", status: "available" },
      { ticketNumber: "678923", name: "Ticket C", description: "Seat C1", status: "available" },
      { ticketNumber: "234567", name: "Ticket D", description: "Seat D1", status: "available" },
      { ticketNumber: "908765", name: "Ticket E", description: "Seat E1", status: "available" }
    ],
    skipDuplicates: true
  });

  console.log("Seed complete");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => {
    await prisma.$disconnect();
  });
