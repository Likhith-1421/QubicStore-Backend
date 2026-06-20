import prisma from "../services/prisma"
import bcrypt from "bcrypt"



export const GenerateOtpRepo = async(Data:any , OTP:any) =>{
    console.log("fullData: ", Data)
    console.log("OTP")
    const otphashing =await bcrypt.hash(OTP.toString(),10)
    
  

    const storeOtp =await prisma.otp.create({
      
        data:{
            email : Data.email,
            Otp :otphashing,
            password : Data.password,
            expired : new Date(Date.now()+ 1 * 60 *1000)
        }
    })
    console.log(storeOtp)
   
    return storeOtp
}

export const deleteOtp = async(Data:any)=>
    {
        const deleteOtp = await prisma.otp.deleteMany({
            where:{
                id : Data.id,
               
            },
            
        })
        return deleteOtp
    } 
