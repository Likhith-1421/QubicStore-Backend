import express from "express"
import CreatePasswordController from "../controller/CreatePasswordController";


const route = express.Router()

route.post("/CreatePassword", CreatePasswordController)
export default route;