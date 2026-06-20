const LogoutController = (req:any,res:any) =>{
console.log("Logout")
try{
res.cookie("token", null ,{
    expires : new Date(Date.now())
  })
}catch(err:any)
{
     res.status(400).json({message:err.message})
}
  

  res.status(200).json({message:"Logout successful"})
}
export default LogoutController