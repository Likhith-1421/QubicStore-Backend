import AdminService from "../services/AdminService";
const AdminController = async(req:any,res:any)=>
{
    try{

   const data = req.body
   const user = req.user
   console.log(user)
const result = await AdminService(data,user)
console.log(result)
res.status(200).json({message:"admin updated successfully",data:result})

    }catch(err:any)
    {
        res.status(500).json({message:err.message})
    }
      


}
export default AdminController;