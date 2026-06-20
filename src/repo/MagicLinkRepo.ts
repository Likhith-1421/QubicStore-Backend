import prisma from "../services/prisma"

const MagicLinkRepo = async(Data:any)=>{
    const  findemail = await prisma.user.findFirst({
        where:{
            email : Data.email
        }
    })
    return findemail
}
export default MagicLinkRepo;