/*
  Warnings:

  - A unique constraint covering the columns `[ticketId]` on the table `Registration` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `ticketId` to the `Registration` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Registration" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "ticketId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Registration_ticketId_key" ON "Registration"("ticketId");
