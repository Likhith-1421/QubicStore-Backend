import express from "express"
import StoreCreateController from "../controller/StoreCreateController"
import authentication from "../../auth/authantication"
import permissionRole from "../../middleware/permissionRole"
const router = express.Router()

router.post("/CreateStore", authentication, permissionRole("WRITE"), StoreCreateController)
export default router

