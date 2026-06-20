import {VerifyOtpRepo} from "../repo/VerifyOtpRepo";
 import { updatedverified } from "../repo/VerifyOtpRepo";
 import { deleteOtp } from "../repo/GenerateOtpRepo";
 import {MagicLinksingupRepo} from "../repo/MagicLinkSignUpRepo";
 import prisma from "../services/prisma";
 import jwt from "jsonwebtoken"
 import bcrypt from "bcrypt"

const VerifyMagicLinkOtpService =async (Data:any, token:any)=>
   
{
   // console.log(Data)
   console.log(token)
     const OTPVERIFY =await VerifyOtpRepo(Data)
  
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
      
        throw new Error("Invalid Otp")
     }
   if(!OTPVERIFY.expired || OTPVERIFY.expired < new Date())
   {
       await deleteOtp(OTPVERIFY.id)
      throw new Error("Otp Expired")

   }

 const update = await updatedverified(OTPVERIFY?.id)
 
if(!token){
    throw new Error("Token not found")
}
type Tokenpayload = {
   email : string
}

const tokens = token.split(" ")[1]
console.log(tokens)
const decode =  jwt.verify(tokens,"likhith@1421")  as Tokenpayload
console.log(decode) 


const find = await prisma.otp.findFirst({
   where:{
     email: decode.email 
   }
})

if(!find){
   throw new Error("User not found")
}

  const data =await MagicLinksingupRepo({
      
        email:Data.email,
        password:Data.password,
        confirmPassword: Data.confirmPassword,
        
    })
    

 

    return {data,update}
}
export default VerifyMagicLinkOtpService;