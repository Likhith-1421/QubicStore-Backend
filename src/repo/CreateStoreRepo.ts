import prisma from "../services/prisma"


const CreateStoreRepo = async(StoreData:any) =>
{
   const {Name,Qunatity,Price,ItemsType,ItemDiscreption,PhotoUrl} = StoreData
   if(!Name || !Qunatity || !Price  || !ItemsType || !ItemDiscreption || !PhotoUrl)
   {
      throw new Error("All fields are required")
   }
   const Store = await prisma.store.create({
        data:
        {
            Name : StoreData.Name,
           Qunatity : StoreData.Qunatity,
            Price : StoreData.Price,
            expired : StoreData.expired,
          ItemsType : StoreData.ItemsType,
         ItemDiscreption : StoreData.ItemDiscreption,
         PhotoUrl : StoreData.PhotoUrl
        }
     })
     console.log(Store)
     return Store

}
export default CreateStoreRepo