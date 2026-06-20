import prisma from "../services/prisma";

const BookingTabelRepo = async (bookingData: any) => {
    const { Name, age, Mobile, email, Members, paymentStuatus, bookingDate } = bookingData;

    if (!Name || !Mobile || !email || !Members || !bookingDate) {
        throw new Error("Name, Mobile, email, Members, and bookingDate are required");
    }

    const table = await prisma.tableBooking.create({
        data: {
            Name,
            age: age ?? null,
            Mobile: String(Mobile).trim(),
            email,
            Members: Number(Members),
            paymentStuatus: paymentStuatus ?? false,
            bookingDate: new Date(bookingDate),
        },
    });

    return table;
};

export default BookingTabelRepo;