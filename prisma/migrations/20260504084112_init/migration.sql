/*
  Warnings:

  - Added the required column `password` to the `otp` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "otp" ADD COLUMN     "password" TEXT NOT NULL;
