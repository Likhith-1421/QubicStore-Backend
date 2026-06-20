import DeleteItemService from "../services/DeleteItemService"

const DeleteItemController = async(req:any,res:any)=>
{
   
    try{
          const Name = req.params.Name
          if(!Name)
          {
            throw new Error("Name is required")
          }
   const Delete = await DeleteItemService(Name)
   res.status(200).json({message:"Data Deleted Successfully", Delete})
    }
    catch(err:any)
    {
        res.status(400).json({message:err.message})
    }
 

}
export default DeleteItemController