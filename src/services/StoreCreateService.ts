import CreateStoreRepo from "../repo/CreateStoreRepo"

const StoreCreateService = async(StoreData:any)=>
{
     const {Name,Qunatity,Price,expired,PhotoUrl,ItemsType,ItemDiscreption} = StoreData

     const StoreCreate = await CreateStoreRepo({
        Name,
        Qunatity,
        Price,
        expired,
       PhotoUrl,
       ItemsType,
       ItemDiscreption
     })
     // if(!Name || !Qunatity || !Price || !expired || !ItemsType || !ItemDiscreption)
     // {
     //    throw new Error("All fields are required")
     // }
     return StoreCreate
}
export default StoreCreateService