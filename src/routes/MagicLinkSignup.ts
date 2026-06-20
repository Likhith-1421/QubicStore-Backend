import express from "express"
import MagicLinkController from "../controller/MagicLinkController"
const router = express.Router()
router.post("/MagicSignup",MagicLinkController)
export default router