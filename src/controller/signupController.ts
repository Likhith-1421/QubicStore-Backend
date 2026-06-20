import SignupService from "../services/Signupservice";
import { SignupValidations } from "../../Validations/SignupValidations";
import { Sign } from "node:crypto";
const SignupController = async(req:any,res:any)=>
{
       console.log("🔥 Controller HIT"); 
       try{
            const data = req.body
        const validateResult = SignupValidations.safeParse(data)
        if(!validateResult.success)
        {
              throw new Error(validateResult.error.issues.map((err) => err.message).join(", "))
        }
            const signup =await SignupService(data)
           // console.log(signup)
           // console.log("before")
            res.status(200).json({message:"Signup successful please login",signup})
                console.log("after")
       }
       catch(err:any)
       {
              res.status(404).json({message:err.message})
       }
       

}
export default SignupController;