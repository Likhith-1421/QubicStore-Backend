/*
  Warnings:

  - Added the required column `ItemDiscreption` to the `store` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ItemsType` to the `store` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "store" ADD COLUMN     "ItemDiscreption" TEXT NOT NULL,
ADD COLUMN     "ItemsType" TEXT NOT NULL;
