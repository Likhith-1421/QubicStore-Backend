import GetDataRepo from "../repo/GetDataRepo"
const GetDataService = async()=>
{
     const getData = await GetDataRepo()
    if(!getData)
    {
        throw new Error("No Data Found")
    }
     return getData

}
export default GetDataService