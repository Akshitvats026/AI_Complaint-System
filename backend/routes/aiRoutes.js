import express from 'express';
import { analyzeComplaintAI } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/analyze', protect, analyzeComplaintAI);

export default router;
