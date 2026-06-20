import prisma from "../services/prisma"

export const FindRole = async(data:any) =>
{
    const findUser = await prisma.user.findUnique({
        where:{
            email : data.email
        }
    })
    return findUser
}


export const AdminRepo = async(data:any) =>{
    const updateadmin = await prisma.user.update({
        where:{
            email : data.email
        },
        data:{
            role : "ADMIN"
        }
    })
    return updateadmin

}
