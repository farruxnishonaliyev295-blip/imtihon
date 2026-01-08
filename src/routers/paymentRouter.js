import { Router } from 'express';
import { overduePayments, pay } from '../controllers/paymentController.js';


const router = Router();
router.get('/overdue', overduePayments);
router.put('/:id/pay', pay);
export default router;