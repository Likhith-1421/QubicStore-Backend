import UpdateStoreServices from "../services/UpdateStoreServices"



const UpdateStoreController = async(req:any,res:any) =>
{
      try{
     const updateStore = req.body
      const Store = await UpdateStoreServices(updateStore)
      console.log(Store)
res.status(200).json({message:"Data Updated Successfully", Store})
      }catch(err:any)
      {
            res.status(400).json({message:err.message})
      }
      

}
export default UpdateStoreController    