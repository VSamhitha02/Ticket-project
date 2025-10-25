-- DropIndex
DROP INDEX "public"."Ticket_ticketNo_key";

-- AlterTable
ALTER TABLE "Ticket" ALTER COLUMN "status" SET DEFAULT 'Pending';
