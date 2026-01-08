import { Router } from 'express';
import { createCar, getCars } from '../controllers/carController.js';


const router = Router();
router.post('/', createCar);
router.get('/', getCars);
export default router;