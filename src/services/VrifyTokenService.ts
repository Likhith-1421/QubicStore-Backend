import jwt from "jsonwebtoken"
const VerifyMagicService = async(data:any)=>{
     const {token} = data
     if(!token){
        throw new Error("Token not found")
     }
    const decoded = await jwt.verify(token,"likhith@1421")
    return decoded

}
export default VerifyMagicService;