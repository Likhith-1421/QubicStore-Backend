import GetDataService from "../services/GetDataService"
const GetStoreDataController  = async(req:any, res:any)=>
{
    try{
    const GetDataFound = await GetDataService()
   res.status(200).json({message:"Data We Got", GetDataFound})
    }
    catch(err:any)
    {
      res.status(400).json({message:err.message})
    }
  
}
export default GetStoreDataController