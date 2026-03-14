import express from 'express';
import { getSkills, getUserById, getUsers, updateUser } from '../controllers/userController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id', authMiddleware, updateUser);
router.get('/skills', getSkills);

export default router;
