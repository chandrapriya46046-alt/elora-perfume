import express from 'express';
import cors from 'cors';
import pg from 'pg';
import { createClient } from '@supabase/supabase-js';

const { Pool } = pg;
const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

const supabaseAuth = createClient(
  process.env.SUPABASE_URL?.trim(),
  process.env.SUPABASE_PUBLISHABLE_KEY?.trim()
);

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

  await pool.query(`
    ALTER TABLE orders
    ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'Pending';
  `);
}

app.get('/', (req, res) => {
  res.send('ELORA Backend is Working!');
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from ELORA Backend!' });
});

app.get('/api/products', (req, res) => {
  res.json([
    { id: 1, name: 'ELORA Rose', price: 2999, description: 'Elegant floral fragrance' },
    { id: 2, name: 'ELORA Oud', price: 3999, description: 'Premium luxury fragrance' },
    { id: 3, name: 'ELORA Vanilla', price: 2499, description: 'Warm vanilla fragrance' }
  ]);
});

// Customer order submission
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
      (order_id, name, phone, address, city, state,
       pin, payment, items, total)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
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

// Verify seller login
async function verifySeller(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7)
      : '';

    if (!token) {
      return res.status(401).json({
        message: 'Login required.'
      });
    }

    const { data, error } =
      await supabaseAuth.auth.getUser(token);

    if (error || !data.user) {
      return res.status(401).json({
        message: 'Invalid login.'
      });
    }

    if (
      !process.env.ADMIN_USER_ID ||
      data.user.id !== process.env.ADMIN_USER_ID
    ) {
      return res.status(403).json({
        message: 'Seller access denied.'
      });
    }

    req.seller = data.user;
    next();

  } catch (error) {
    console.error('VERIFY SERVER ERROR:', error.message);

    res.status(401).json({
      message: 'Authentication failed.'
    });
  }
}

// Seller-only orders
app.get('/api/orders', verifySeller, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM orders ORDER BY created_at DESC'
    );

    res.json(result.rows);

  } catch (error) {
    console.error('Fetch orders error:', error);

    res.status(500).json({
      message: 'Could not fetch orders.'
    });
  }
});

// Update order status - Seller only
app.patch('/api/orders/:id/status', verifySeller, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      'Pending',
      'Processing',
      'Shipped',
      'Delivered',
      'Cancelled'
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid order status.'
      });
    }

    const result = await pool.query(
      `UPDATE orders
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [status, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Order not found.'
      });
    }

    res.json({
      message: 'Order status updated successfully.',
      order: result.rows[0]
    });

  } catch (error) {
    console.error('Update status error:', error);

    res.status(500).json({
      message: 'Could not update order status.'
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