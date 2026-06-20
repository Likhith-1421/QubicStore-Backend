import express from "express"
import GetDataIdController from "../controller/GetDataIdController"

const route = express.Router()

route.get("/Data/:Name", GetDataIdController)
export default route