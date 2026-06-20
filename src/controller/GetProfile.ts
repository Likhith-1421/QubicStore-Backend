import getProfileService from "../services/GetProfileService";
const GetProfileController = async (req:any, res:any)=>
{
    try{
 const user = req.user
    console.log(user)
   const result = await getProfileService(user)
    res.status(200).json({message:"Profile retrieved successfully", profile:result})
    }
    catch(err:any)
    {
        res.status(400).json({error:err.message})
    }
  
   
}
export default GetProfileController;