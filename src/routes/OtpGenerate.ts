import express from "express"
import GenerateOtpController from "../controller/GenerateOtpController"

const router = express.Router()

router.post("/generateOtp", GenerateOtpController)
export default router