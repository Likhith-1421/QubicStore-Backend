const getProfileService=(user:any)=>
{
    if(!user)
    {
        throw new Error("User not found")
    }
}
export default getProfileService;