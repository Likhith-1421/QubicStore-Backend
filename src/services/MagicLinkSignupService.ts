import { email } from "zod"
import { MagicLinksingupRepo } from "../repo/MagicLinkSignUpRepo"
import GenerateOtpService from "./GenerateOtpService"
import VerifyOtpService from "./VerifyOtpService"
import jwt from "jsonwebtoken"
// import { findOtpStatus } from "../repo/MagicLinkSignUpRepo"
// import { deleteOtp } from "../repo/MagicLinkSignUpRepo"
const MagicLinkSignupService = async(Data:any) =>{


    if(Data.password !== Data.confirmPassword)
    {
          throw new Error("Passwords do not match")
    }

   const otp = await GenerateOtpService({email:Data.email,password:Data.password})
  
const token = jwt.sign({email:Data.email}, "likhith@1421", {expiresIn:"1m"})


    
    // const data =await MagicLinksingupRepo({
      
    //     email:Data.email,
    //     password:Data.password,
    //     confirmPassword: Data.confirmPassword,
        
    // })
    // const otpStatus = await findOtpStatus({email:Data.email})
    // if(otpStatus?.Verified == false){
    //     await deleteOtp({email:Data.email})
    // }

// console.log(data)
   return {otp,token}

}
export default MagicLinkSignupService;