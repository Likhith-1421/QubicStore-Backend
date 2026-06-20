import prisma from "../services/prisma"

const GetDataIdRepo =async(Name:any) =>
{
    const GetDataId = await prisma.store.findUnique({
        where : 
        {
            Name : Name
        }
    })
    return GetDataId

}
export default GetDataIdRepo