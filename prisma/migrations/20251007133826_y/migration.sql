/*
  Warnings:

  - Added the required column `userEmail` to the `Ticket` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Ticket" ADD COLUMN     "userEmail" TEXT NOT NULL;
