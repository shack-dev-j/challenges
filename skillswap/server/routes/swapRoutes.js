import express from 'express';
import { createSwapRequest, getSwaps, updateSwap } from '../controllers/swapController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/swaps', authMiddleware, createSwapRequest);
router.get('/swaps', authMiddleware, getSwaps);
router.put('/swaps/:id', authMiddleware, updateSwap);

export default router;
