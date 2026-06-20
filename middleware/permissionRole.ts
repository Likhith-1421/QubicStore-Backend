import Permissions from "../src/Permissions";

const permissionRole = (requiredPermission:any)=>{
    return (req:any,res:any,next:any)=>{

        type Role = keyof typeof Permissions;
//type Permission = (typeof Permissions)[Role][number];
        const userrole = req.user.role as Role

        if(!Permissions[userrole]?.includes(requiredPermission)){
            res.status(403).json({message:"you dont have permission to access this resource"})
        } else {
            next()

        }
    }
}
export default permissionRole;