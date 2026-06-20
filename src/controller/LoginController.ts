import LoginService from "../services/LoginService";
const LoginController = async(req:any,res:any)=>
{
    try{
             const data = req.body;
             const result =await LoginService(data)
             res.cookie("token",result)
            // console.log(result)
             res.status(200).json({message:"Login successful",token:result})
    }
    catch(err:any)
    {
        res.status(400).json({message:err.message})
    }
   
    
}
export default LoginController;