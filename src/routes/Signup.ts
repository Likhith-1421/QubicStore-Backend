import express from 'express';
import SignupController from '../controller/signupController';

const router = express.Router()

router.post("/signup", SignupController)
export default router;