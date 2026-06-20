import express from "express"
import BookingTabelController from "../controller/BookingTbaleController"
const router = express.Router()

router.post("/BookingTable", BookingTabelController)
export default router
