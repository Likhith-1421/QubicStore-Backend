import prisma from "../services/prisma";
import bcrypt from "bcrypt"
import {Role} from "@prisma/client"

export const SignupRepo = async (data: any) => {
    const { email, password } = data
    const hashpassword = await bcrypt.hash(password, 10)
    const signup = await prisma.user.create({
        data: {
            email,
            password: hashpassword,
        }
    })
    return signup
}

export const findotpemail = async(data:any) =>
{
    const findemail = await prisma.otp.findFirst({
        where:{
            email : data.email
        }
    })
   return findemail
}

export const findemail = async (data: any) => {
    const findemail = await prisma.user.findFirst({
        where: {
            email: data.email,
        }
    })
    return findemail
}