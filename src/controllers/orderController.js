import { pool } from '../databases/db.js';


export const createOrder = async (req, res) => {
const { customer_id, car_id, months } = req.body;


const car = await pool.query('SELECT price FROM cars WHERE id=$1', [car_id]);
const price = car.rows[0].price;


const advance = price * 0.2;
let percent = months === 1 ? 15 : months === 3 ? 30 : 55;


const total = (price - advance) * (1 + percent / 100);
const monthly = total / months;


const order = await pool.query(
`INSERT INTO orders(customer_id, car_id, total_price, advance_payment, months, interest_percent, monthly_payment)
VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
[customer_id, car_id, price, advance, months, percent, monthly]
);

for (let i = 1; i <= months; i++) {
await pool.query(
`INSERT INTO payments(order_id, payment_month, amount, due_date)
VALUES($1,$2,$3,CURRENT_DATE + ($2 || ' month')::interval)`,
[order.rows[0].id, i, monthly]);
}


res.json(order.rows[0]);
};


export const getOrders = async (_, res) => {
const result = await pool.query('SELECT * FROM orders');
res.json(result.rows);
};