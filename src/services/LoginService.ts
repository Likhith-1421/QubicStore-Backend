import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { LoginRepo } from "../repo/LoginRepo";
const LoginService = async(data:any) =>
{
 
        const findemail = await LoginRepo(data)
        if(!findemail)
        {
            throw new Error("Invalid email or password")
        }
    const  passwordVerify = await bcrypt.compare(data.password,findemail?.password)
    if(!passwordVerify || !findemail){
        throw new Error("Invalid password or email")
    }

     const token =await jwt.sign({email:data.email,role:findemail.role},"Likhith@1421" ,{expiresIn:"1hr"})
     return token;
}
export default LoginService;