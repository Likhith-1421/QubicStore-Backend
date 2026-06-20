import {VerifyOtpRepo} from "../repo/VerifyOtpRepo";
 import { updatedverified } from "../repo/VerifyOtpRepo";
 import { deleteOtp } from "../repo/GenerateOtpRepo";
 import bcrypt from "bcrypt"

const VerifyOtpService =async (Data:any)=>
{
   console.log(Data)
     const OTPVERIFY =await VerifyOtpRepo(Data)
   //   console.log(OTPVERIFY)
     if(!OTPVERIFY)
     {
        throw new Error("Otp not found 1")
     }
     if(!OTPVERIFY?.Otp?.toString())
     {
        throw new Error("Otp not found")
     }

      const verifyhashotp = await bcrypt.compare(Data.otp,OTPVERIFY.Otp)
      // console.log(OTPVERIFY.Otp)
     if(!verifyhashotp)
     {
      // console.log("OTP FAILED")
        throw new Error("Invalid Otp")
     }
   if(!OTPVERIFY.expired || OTPVERIFY.expired < new Date())
   {
       await deleteOtp(OTPVERIFY.id)
      throw new Error("Otp Expired")

   }

  
   //   if(Data.otp !== OTPVERIFY?.Otp)
   //   {
   //      throw new Error("Invalid Otpsss")
   //   }
    const update = await updatedverified(OTPVERIFY?.id)
    return update
}
export default VerifyOtpService;