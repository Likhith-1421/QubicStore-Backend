//import { DeleteRepo } from "../repo/DeleteItemRepo"
import { DeleteItem } from "../repo/DeleteItemRepo"
const DeleteItemService = async(Name:any)=>
{
   
   // const deletes = await DeleteRepo(Name)
   // console.log(deletes)
   
   // if(!deletes)
   // {
   //  throw new Error("Item not found")
   // }
  
   const Delete = await DeleteItem(Name)
   return Delete
   
}
export default DeleteItemService