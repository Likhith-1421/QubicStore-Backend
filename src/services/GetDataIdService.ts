import GetDataIdRepo from "../controller/GetDataIdRepo"
const GetDataIdService = async(Name :any) =>
{
     const GetDataId = await GetDataIdRepo(Name)
     if(!GetDataId)
     {
        throw new Error("No Data Found")
     }
     return GetDataId

}
export default GetDataIdService