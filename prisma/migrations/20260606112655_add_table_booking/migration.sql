-- CreateTable
CREATE TABLE "TableBooking" (
    "id" TEXT NOT NULL,
    "Name" TEXT NOT NULL,
    "age" INTEGER,
    "Mobile" INTEGER NOT NULL,
    "paymentStuatus" BOOLEAN NOT NULL DEFAULT false,
    "bookingDate" TIMESTAMP(3) NOT NULL,
    "createdat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TableBooking_pkey" PRIMARY KEY ("id")
);
