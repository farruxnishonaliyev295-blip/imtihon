import express from 'express';
import dotenv from 'dotenv';

import carRouter from './routers/carRouter.js';
import customerRouter from './routers/customerRouter.js';
import orderRouter from './routers/orderRouter.js';
import paymentRouter from './routers/paymentRouter.js';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/cars', carRouter);
app.use('/customers', customerRouter);
app.use('/orders', orderRouter);
app.use('/payments', paymentRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
