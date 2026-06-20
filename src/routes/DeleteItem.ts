import express from "express"
import DeleteItemController from "../controller/DeleteItemController"
import authentication from "../../auth/authantication"
import permissionRole from "../../middleware/permissionRole"
const router = express.Router()

router.delete("/DeleteItem/:Name",authentication, permissionRole("WRITE"), DeleteItemController)
export default router