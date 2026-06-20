import express from "express"
import StoreCreateController from "../controller/StoreCreateController"

const router = express.Router()

router.post("/UpdateStore", StoreCreateController)
export default router