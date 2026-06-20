import express from "express"
import AdminController from "../controller/AdminController"
import authentication from "../../auth/authantication"
import Permissions from "../Permissions"
const router = express.Router()

router.patch("/admin",authentication, AdminController)

export default router