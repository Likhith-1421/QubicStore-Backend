import express from "express"
import LogoutController from "../controller/LogoutController"

const router = express.Router()
console.log("Logout")
router.post("/logout", LogoutController)
export default router