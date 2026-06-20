import MagicLinksServices from "../services/MagicLinkService";
const MagicLinkController = async(req:any, res:any) =>
{
    try{
    const Data = req.body
    if(!Data.email){
        throw new Error("Email Required")
    }
    const result =await MagicLinksServices(Data)
    // console.log(result)
    
    res.cookie("token",result)
    res.status(200).json({message:`Check your mail ${Data.email}`, result})
    }catch(err:any)
    {
        res.status(400).json({message:err.message})
    }
   

}
export default MagicLinkController;