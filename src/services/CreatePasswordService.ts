import { CreatePaswwordRepo } from "../repo/CreatePasswordRepo"
import { findEmail } from "../repo/CreatePasswordRepo"
import bcrypt from "bcrypt"
const CreatePasswordService = async(Data:any) =>{
    
    if(Data.password !== Data.confirmPassword)
    {
        throw new Error("Passwords do not match")
    }
   
 


 

    const create = await CreatePaswwordRepo({
        email : Data.email,
        password : Data.password,
        confirmPassword : Data.confirmPassword
    })
    return create

    
}
export default CreatePasswordService;