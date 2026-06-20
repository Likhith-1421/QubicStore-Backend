import prisma from "../services/prisma"

const UpdateStoreRepo = async(updateStore:any)=>
{
    const Update = await prisma.store.updateMany({
        where :
        {
            Name : updateStore.Name
        },
        data :
        {
             Name : updateStore.Name,
             Qunatity : updateStore.Qunatity,
             Price : updateStore.Price,
             expired : updateStore.expired,
             Manufactured : updateStore.Manufactured

        }
    })
    return Update

}
export default UpdateStoreRepo