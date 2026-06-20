/*
  Warnings:

  - Made the column `Manufactured` on table `store` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "store" ALTER COLUMN "Manufactured" SET NOT NULL,
ALTER COLUMN "Manufactured" SET DATA TYPE TEXT;
