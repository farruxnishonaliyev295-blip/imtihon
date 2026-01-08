CREATE DATABASE car_sales;
\c car_sales;

CREATE TABLE cars (
    id SERIAL PRIMARY KEY,
    model VARCHAR(100) NOT NULL,
    price NUMERIC(12,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES customers(id) ON DELETE CASCADE,
    car_id INT REFERENCES cars(id),
    total_price NUMERIC(12,2),
    advance_payment NUMERIC(12,2),
    months INT CHECK (months IN (1,3,6)),
    interest_percent INT,
    monthly_payment NUMERIC(12,2),
    start_date DATE DEFAULT CURRENT_DATE
);


CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    order_id INT REFERENCES orders(id) ON DELETE CASCADE,
    payment_month INT,
    amount NUMERIC(12,2),
    due_date DATE,
    paid BOOLEAN DEFAULT FALSE
);
