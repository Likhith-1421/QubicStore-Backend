import MagicLinkSignupService from "../services/MagicLinkSignupService"
const MagicLinkControllerSignup = async(req:any,res:any)=>{

    try{
          const Data = req.body
          const result = await MagicLinkSignupService(Data)
          res.cookie("token",result)
          res.status(200).json({message:"Signup successful",result})
    }catch(err:any)
    {
        res.status(400).json({message:err.message})
    }



}
export default MagicLinkControllerSignup;