/*
  Warnings:

  - You are about to drop the column `Username` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `mobile` on the `user` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "user_mobile_key";

-- AlterTable
ALTER TABLE "user" DROP COLUMN "Username",
DROP COLUMN "mobile";
