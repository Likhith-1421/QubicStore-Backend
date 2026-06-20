/*
  Warnings:

  - Changed the type of `Qunatity` on the `store` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "store" DROP COLUMN "Qunatity",
ADD COLUMN     "Qunatity" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "Otp" INTEGER;
