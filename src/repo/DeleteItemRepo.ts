import prisma from "../services/prisma"

// export const DeleteRepo = async(Name:any)=>
// {
//     const Delete = await prisma.store.findUnique({
//         where :
//         {
//             Name : Name.Name
//         }
//     })
//     console.log(Delete)
//     return Delete
// }

export const DeleteItem = async(Name:any)=>
{
    const Delete = await prisma.store.deleteMany({
        where:
        {
            Name : Name

        }
    })
    return Delete
}
