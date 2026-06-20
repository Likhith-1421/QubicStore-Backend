import VerifyMagicLinkOtpService from "../services/VerifyMagicLinkOtpService";
const VerifyMagicLinkOtpController = async(req:any,res:any)=>
{
    try{
        const  Data = req.body
        const token = req.headers.authorization
        console.log(token)
        const result = await VerifyMagicLinkOtpService(Data,token)
        res.status(200).json({message:"Otp verified successfully",result})

    }catch(err:any)
    {
        res.status(400).json({message:err.message})
    }
    

}
export default VerifyMagicLinkOtpController;