import VerifyMagicService from "../services/VrifyTokenService";
const VerifyMagicController = async(req:any,res:any) =>{
    try{
   const data = req.query
   console.log(data)
    const result =await  VerifyMagicService(data)
    res.status(200).json({message:"Magic link verified successfully",result})
    }
    catch(err:any)
    {
        res.status(400).json({message:err.message})
    }
 
}
export default VerifyMagicController;
