import {AdminRepo} from "../repo/AdminRepo";
import { FindRole } from "../repo/AdminRepo";
const AdminService = async(data:any,user:any)=>
{
    
    const findUser = await FindRole(data)
    if(!findUser)
    {
        throw new Error("User not found")
    }
    if(findUser.role == "ADMIN")
    {
        throw new Error("you are already an admin")
    }

    const updateadmin = await AdminRepo(data)
    return updateadmin
}
export default AdminService;