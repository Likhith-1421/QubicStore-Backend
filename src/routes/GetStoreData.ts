import express from "express"
import GetStoreDataController from "../controller/GetStoreDataController"

const router = express.Router()

router.get("/GetData", GetStoreDataController)
export default router