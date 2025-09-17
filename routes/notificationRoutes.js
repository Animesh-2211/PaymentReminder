import express from 'express';
import { sendManualNotification } from '../controllers/NotificationController.js';
import { protect } from '../middleware/authMiddleware.js';



const router = express.Router();
router.post('/send',protect, sendManualNotification);

export default  router;