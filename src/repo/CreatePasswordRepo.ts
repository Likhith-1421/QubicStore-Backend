import prisma from "../services/prisma"
import bcrypt from "bcrypt"

export const CreatePaswwordRepo = async(Data:any) =>{
    const findOtpUser =await prisma.otp.findFirst({
        where:{
            email : Data.email
        },
        orderBy:{
            id : "desc"
        }
    })
    
    if(!findOtpUser)
    {
        throw new Error("User not found")
    }
 
    const existingUser = await prisma.user.findUnique({
        where:{
            email : findOtpUser.email
        }
    })

    if(existingUser && existingUser.password)
    {
        const isSame = await bcrypt.compare(Data.password,existingUser.password)
        console.log(isSame)
        if(isSame)
    {
        throw new Error("New password must be different from old password")
    }
    }

    
    
    const passwordHash = await bcrypt.hash(Data.password,10)

     const findUser = await prisma.user.findUnique({
        where:{
            email : findOtpUser.email
        }
    })
    

        const create =await prisma.user.upsert({
            where:{
                email : findOtpUser.email
            },
        update:{
           
            password : passwordHash
        },
        create:{
            email : findOtpUser.email,
            password : passwordHash
        }
    })
   return{
    message : findUser ? "Password updated successfully" : "Password created successfully",
    create
   }
}


export const findEmail = async(email:any)=>{
    const findEmail = await prisma.user.findUnique({
        where :{
            email : email 
        }
    })
    return findEmail
}
