import express from "express"
import VerifyMagicController from "../controller/VerifyMagicController"

const router = express.Router()
router.get("/VerifyMagic", VerifyMagicController)
export default router