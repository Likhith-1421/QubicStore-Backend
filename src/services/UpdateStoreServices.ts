import UpdateStoreRepo from "../repo/UpdateStoreRepo"


interface update
   
    {
         Name : string,
         Qunatity? : number,
         Price?: number,
         expired?: string,
         Manufactured?: string
    }
const UpdateStoreServices = async(updateStore:update) =>
{
    
const {Qunatity,Price} = updateStore

  
   if(Qunatity !== undefined &&typeof Qunatity !== "number")
{
    throw new Error("Qunatity must be a number")

}

if(Price !== undefined && Price < 0 )
{
     throw new Error("price must be a positive number")
}

   const Update = await UpdateStoreRepo(updateStore)
   return Update
}
export default UpdateStoreServices