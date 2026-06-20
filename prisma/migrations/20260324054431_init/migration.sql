-- CreateTable
CREATE TABLE "store" (
    "id" SERIAL NOT NULL,
    "Name" TEXT NOT NULL,
    "Qunatity" TEXT NOT NULL,
    "Price" INTEGER NOT NULL,
    "expired" TIMESTAMP(3),
    "Manufactured" INTEGER,

    CONSTRAINT "store_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "store_Name_key" ON "store"("Name");
