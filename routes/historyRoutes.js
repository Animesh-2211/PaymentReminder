// routes/historyRoutes.js
import express from 'express';
import { getHistory } from '../controllers/billController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getHistory);

export default router;