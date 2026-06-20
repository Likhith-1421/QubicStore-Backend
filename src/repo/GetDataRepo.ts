import prisma from "../services/prisma"

const GetDataRepo = async() =>
{
    const getdata = await  prisma.store.findMany()
    return getdata

}
export default GetDataRepo