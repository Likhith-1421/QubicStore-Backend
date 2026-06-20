/*
  Warnings:

  - You are about to drop the column `Manufactured` on the `store` table. All the data in the column will be lost.
  - Added the required column `PhotoUrl` to the `store` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "store" DROP COLUMN "Manufactured",
ADD COLUMN     "PhotoUrl" TEXT NOT NULL;
