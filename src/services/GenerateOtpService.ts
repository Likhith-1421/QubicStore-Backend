import nodemailer from "nodemailer"
import {GenerateOtpRepo} from "../repo/GenerateOtpRepo"


const GenerateOtpService = async(Data:any)=>{

    // console.log("fullData: ", Data)
    const transport = nodemailer.createTransport({
        service:"gmail",
        auth:{
             user : "likhithpbk@gmail.com",
             pass : "fhajzqhlgifgfygo"
        }
    })
 
    const OTP = Math.floor(100000 + Math.random() * 900000)
console.log(OTP)

    const storeOtp = await GenerateOtpRepo(Data, OTP)
    
    console.log(storeOtp.Otp)
   

  const sendmail =  await transport.sendMail({
        from : "likhithpbk@gmail.com",
        to : Data.email,
        subject : "QubicMart Super Store",

        html : ` <h1>Otp  Verification</h1>
            
            <p>YOUR OTP IS :</p>
            <div style="border:1px solid white; width:100px; text-align:center; background-color:#d3d3d3; width:100%; height:70px; line-height:50px;border-radious:10px">
             <h2>${OTP}</h2>
            </div>
           <p>THIS OTP IS VALID FOR 1 MINUTE</p>
            <p>PLEASE DO NOT SHARE THIS OTP WITH ANYONE</p>
            <p>THANK YOU</p>`

    })
     console.log(storeOtp.Otp)
   return OTP
  
    

}
export default GenerateOtpService;