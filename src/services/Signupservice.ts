import {SignupRepo} from "../repo/SignupRepo";
import { findemail } from "../repo/SignupRepo";

const SignupService = async(data:any)=>
{
    const User = await findemail(data)
    if(User?.email)
    {
        throw new Error("user already exists")
    }

    const signup = await SignupRepo({
        email: data.email,
        password: data.password,
    })

    return signup
}
export default SignupService;