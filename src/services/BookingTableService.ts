import BookingTabelRepo from "../repo/BookingTableRepo";

const BookingTableService = async (data: any) => {
    const { Name, age, Mobile, email, Members, paymentStuatus, bookingDate } = data;

    const booking = await BookingTabelRepo({
        Name,
        age,
        Mobile,
        email,
        Members,
        paymentStuatus,
        bookingDate,
    });

    return booking;
};

export default BookingTableService;