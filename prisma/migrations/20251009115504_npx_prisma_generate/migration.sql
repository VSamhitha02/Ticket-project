/*
  Warnings:

  - Made the column `description` on table `Ticket` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `name` to the `User` table without a default value. This is not possible if the table is not empty.
  - Made the column `password` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "public"."Ticket_ticketNumber_key";

-- AlterTable
ALTER TABLE "Payment" ALTER COLUMN "status" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Ticket" ALTER COLUMN "description" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "name" TEXT NOT NULL,
ALTER COLUMN "password" SET NOT NULL;
