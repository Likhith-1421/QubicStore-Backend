import express from 'express';
import GetProfileController from '../controller/GetProfile';
import authentication from '../../auth/authantication';

const router = express.Router()

router.get("/GetProfile", authentication, GetProfileController)
export default router;