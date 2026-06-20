import BookingTableService from "../services/BookingTableService"
const BookingTabelController = async(req:any, res:any) =>{
    try{
        const data = req.body
     const booking = await BookingTableService(data)
     res.status(200).json({message:"Successfully completed booking", booking})

    }catch(err:any){
        res.status(400).json({message:err.message})
    }
}
export default BookingTabelController