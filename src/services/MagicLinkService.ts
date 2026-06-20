import jwt from "jsonwebtoken"
import nodemailer from "nodemailer"
import MagicLinkRepo from "../repo/MagicLinkRepo"
const MagicLinksServices = async(Data:any) =>
{
    const findemail = await MagicLinkRepo(Data)
    // if(!findemail)
    // {
    //     throw new Error("Please Register if you don't have an account")
    // }
    
      const token = jwt.sign({email:Data.email}, "likhith@1421", {expiresIn:"1m"})
      const link = `http://localhost:5173/verifymagiclink?token=${token}`

      const transport = nodemailer.createTransport({
            service:"gmail",
            auth:{
                  user:"likhithpbk@gmail.com",
                  pass : "fhajzqhlgifgfygo"
            }

        })

const sendemail = await transport.sendMail({
    from : "likhithpbk@gmail.com",
    to : Data.email,
    subject : "QubicMart Super Store",

    html : `
    <h1>Magic Link</h1>
     <a href= "${link}">${link}</h2>
    
    `
}) 
   return token
 
}

export default MagicLinksServices