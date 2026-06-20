/*
  Warnings:

  - You are about to drop the column `confirmPassword` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "user" DROP COLUMN "confirmPassword";

-- CreateTable
CREATE TABLE "signup" (
    "id" SERIAL NOT NULL,
    "password" TEXT NOT NULL,
    "confirmPassword" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "signup_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "signup_email_key" ON "signup"("email");
