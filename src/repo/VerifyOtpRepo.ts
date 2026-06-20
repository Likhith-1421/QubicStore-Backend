import prisma from "../services/prisma"

export const VerifyOtpRepo = async (Data: any) => {
    //console.log("DATA")
    const findOtp = await prisma.otp.findFirst({
        where: {
            // Otp : Data.otp,
            email: Data.email
        },
        orderBy: {
            id: "desc" 
        }
    })
    console.log(findOtp)
    return findOtp
}


export const updatedverified = async (id: number) => {

    const update = await prisma.otp.update({
        where: {
            id: id
        },
        data: {
            Verified: true
        }
    })
    return update
}

