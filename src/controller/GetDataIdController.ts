import GetDataIdService from "../services/GetDataIdService"

const GetDataId = async(req:any, res:any)=>
{
    try{
         const Name = req.params.Name
   const GetData = await GetDataIdService(Name)
   res.status(200).json({message:"Data We Got", GetData})
    }
    catch(err:any)
    {
       res.status(400).json({message:err.message})
    }
  

}
export default GetDataId