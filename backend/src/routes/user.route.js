import {Router} from 'express';
import { registerUser , loggingInUser, logoutUser} from '../controllers/user.controller.js';
const router = Router();

router.route('/register').post(registerUser);
router.route('/login').post(loggingInUser);
router.route('/logout').post(logoutUser);

export default router;