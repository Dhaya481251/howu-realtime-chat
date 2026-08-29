import express from 'express';
import authController from '../controllers/authController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import profileController from '../controllers/profileController.js';

const router = express.Router();

router.post('/register',authController.registerUser);
router.post('/login',authController.loginUser);
router.get('/profile',authMiddleware,profileController.getProfile);
router.post('/refresh',authController.refreshAccessToken);
router.post('/logout',authController.logoutUser);
export default router;