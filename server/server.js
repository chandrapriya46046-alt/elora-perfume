import express from 'express';
import cors from 'cors';
import pg from 'pg';

const { Pool } = pg;

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Create orders table
async function createOrdersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      order_id TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      pin TEXT NOT NULL,
      payment TEXT NOT NULL,
      items JSONB NOT NULL,
      total NUMERIC NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}

app.get('/', (req, res) => {
  res.send('ELORA Backend is Working!');
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from ELORA Backend!' });
});

app.get('/api/products', (req, res) => {
  const products = [
    { id: 1, name: 'ELORA Rose', price: 2999, description: 'Elegant floral fragrance' },
    { id: 2, name: 'ELORA Oud', price: 3999, description: 'Premium luxury fragrance' },
    { id: 3, name: 'ELORA Vanilla', price: 2499, description: 'Warm vanilla fragrance' }
  ];

  res.json(products);
});

// Save orders in Supabase
app.post('/api/orders', async (req, res) => {
  try {
    const {
      name, phone, address, city, state,
      pin, payment, items, total
    } = req.body;

    if (
      !name || !phone || !address || !city ||
      !state || !pin || !payment ||
      !Array.isArray(items) || items.length === 0 ||
      !Number.isFinite(Number(total)) ||
      Number(total) <= 0
    ) {
      return res.status(400).json({
        message: 'Please fill all required details.'
      });
    }

    const orderId = 'ELORA-' + Date.now();

    await pool.query(
      `INSERT INTO orders
      (order_id, name, phone, address, city, state, pin, payment, items, total)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
        orderId, name, phone, address, city, state,
        pin, payment, JSON.stringify(items), Number(total)
      ]
    );

    res.status(201).json({
      message: 'Order saved successfully.',
      orderId
    });

  } catch (error) {
    console.error('Order save error:', error);
    res.status(500).json({
      message: 'Could not save order.'
    });
  }
});

const PORT = process.env.PORT || 5000;

createOrdersTable()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error);
    process.exit(1);
  });