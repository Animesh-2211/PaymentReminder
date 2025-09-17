// routes/billRoutes.js
import express from 'express';
import { addBill, deleteBill, getBills, updateBill } from '../controllers/billController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, addBill);
router.get('/', protect, getBills);
router.put('/:id', protect, updateBill);
router.delete('/:id', protect, deleteBill);

export default router;