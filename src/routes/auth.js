import { Router } from 'express';
const router = Router('/auth');
import authController from '../controllers/authController.js';

router.post('/register', authController.register);
router.post('/login', authController.login);

export default router;
