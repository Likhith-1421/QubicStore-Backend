/*
  Warnings:

  - You are about to drop the column `Otp` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "user" DROP COLUMN "Otp";

-- CreateTable
CREATE TABLE "otp" (
    "id" SERIAL NOT NULL,
    "Otp" INTEGER,
    "email" TEXT NOT NULL,

    CONSTRAINT "otp_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "otp_email_key" ON "otp"("email");
