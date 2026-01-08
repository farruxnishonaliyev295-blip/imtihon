import { pool } from '../databases/db.js';


export const createCustomer = async (req, res) => {
const { full_name, phone } = req.body;
const result = await pool.query(
'INSERT INTO customers(full_name, phone) VALUES($1,$2) RETURNING *',
[full_name, phone]
);
res.json(result.rows[0]);
};


export const getCustomers = async (_, res) => {
const result = await pool.query('SELECT * FROM customers');
res.json(result.rows);
};