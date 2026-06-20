/*
  Warnings:

  - The `Otp` column on the `otp` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "otp" DROP COLUMN "Otp",
ADD COLUMN     "Otp" INTEGER;
