import { pool } from '../databases/db.js';


export const overduePayments = async (_, res) => {
const result = await pool.query(`
SELECT c.full_name, ca.model, p.payment_month, p.amount, p.due_date
FROM payments p
JOIN orders o ON p.order_id=o.id
JOIN customers c ON o.customer_id=c.id
JOIN cars ca ON o.car_id=ca.id
WHERE p.paid=false AND p.due_date < CURRENT_DATE
`);
res.json(result.rows);
};


export const pay = async (req, res) => {
const { id } = req.params;
await pool.query('UPDATE payments SET paid=true WHERE id=$1', [id]);
res.json({ message: 'Payme' });
};