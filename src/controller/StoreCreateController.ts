
import StoreCreateService from "../services/StoreCreateService"


const StoreCreateController = async(req:any,res:any)=>
{
   console.log("🔥 Controller HIT");  
  try{
const  StoreData = req.body
    const StoreCreate = await StoreCreateService(StoreData)
    
    console.log("before")
  res.status(200).json({message:"Data Created Successfully", StoreCreate})
  
    console.log("after")
  }catch(err:any)
  {
    res.status(400).json({message:err.message})
  }
    

}
export default StoreCreateController