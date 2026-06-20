import express from "express"
import MagicLinkController from "../controller/MagicLinkController"


const router = express.Router()

router.post("/Magiclink", MagicLinkController)
export default router