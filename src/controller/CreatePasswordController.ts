import CreatePasswordService from "../services/CreatePasswordService";
const CreatePasswordController = async(req:any, res:any)=>{

    try{
        const Data = req.body
        // if(!Data.passowrd)
        // {
        //     throw new Error("Password Required")
        // }
        const result =await CreatePasswordService(Data)
        res.status(200).json({result})

    }catch(err:any){
        res.status(400).json({message:err.message})
    }

    

}
export default CreatePasswordController;