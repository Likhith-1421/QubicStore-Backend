import GenerateOtpService from "../services/GenerateOtpService";
const GenerateOtpController = async(req:any,res:any) =>
{
    console.log("🔥 Controller HIT"); 
    try{
           const Data = req.body
           console.log("total:", Data)
           if(!Data.email)
           {
            throw new Error("Email required")
           }
           const result = await GenerateOtpService(Data)
           //console.log(result)
           res.status(200).json({message:'Otp sent successfully', result})
    }
    catch(err:any)
    {
        res.status(400).json({message:err.message})
    }
   


}
export default GenerateOtpController;