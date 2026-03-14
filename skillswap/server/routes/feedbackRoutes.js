import express from 'express';
import { createFeedback, getFeedbackForUser } from '../controllers/feedbackController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/feedback', authMiddleware, createFeedback);
router.get('/feedback/:userId', getFeedbackForUser);

export default router;
