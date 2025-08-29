import { Router } from 'express';
import { getAllUsers, getUserById } from '../controllers/userController.js';

const router = Router();

router.get('/users', getAllUsers);
router.get('/users/:userId', getUserById);

export default router;
