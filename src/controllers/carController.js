import { pool } from '../databases/db.js';


export const createCar = async (req, res) => {
const { model, price } = req.body;
const result = await pool.query(
'INSERT INTO cars(model, price) VALUES($1,$2) RETURNING *',
[model, price]
);
res.json(result.rows[0]);
};


export const getCars = async (_, res) => {
const result = await pool.query('SELECT * FROM cars');
res.json(result.rows);
};