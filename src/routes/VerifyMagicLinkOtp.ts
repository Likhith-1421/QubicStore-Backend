import express from "express"
import VerifyMagicLinkOtpController from "../controller/VerifyMagicLinkOtpController"

const router = express.Router()

router.post("/VerifyMagicLinkOtp",VerifyMagicLinkOtpController)
export default router