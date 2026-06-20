/*
  Warnings:

  - You are about to drop the `signup` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `Password` to the `otp` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "otp" ADD COLUMN     "Password" TEXT NOT NULL;

-- DropTable
DROP TABLE "signup";
