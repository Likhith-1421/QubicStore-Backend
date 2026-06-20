import prisma from "../services/prisma"

export const LoginRepo = (data:any)=>
{
    const findemail = prisma.user.findFirst({
        where:{
            email:data.email
        }
    })
        return findemail
}
