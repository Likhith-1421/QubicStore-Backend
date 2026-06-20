import prisma from "../services/prisma"

export const MagicLinksingupRepo = async(Data:any)=>{   
    
    const findemail = await prisma.user.create({
        data:{
            email : Data.email,
            password : Data.password,
           
            
        }
    })
return findemail
}

// export const findOtpStatus = async(Data:any) =>
// {
//      const findotpstatus = await prisma.otp.findFirst({
//         where:{
//             email : Data.email
//         }
//      })
//      return findotpstatus
// }

// export const deleteOtp = async(Data:any)=>{
//      const deleteotp = await prisma.signup.deleteMany({
//         where:{
//             email : Data.email
//         }
//      })
//      return deleteotp
// }
 