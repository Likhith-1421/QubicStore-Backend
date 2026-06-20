/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `TableBooking` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `Members` to the `TableBooking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `TableBooking` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TableBooking" ADD COLUMN     "Members" INTEGER NOT NULL,
ADD COLUMN     "email" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "TableBooking_email_key" ON "TableBooking"("email");
