import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.send('ELORA Backend is Working!');
});

app.get('/api/test', (req, res) => {
  res.json({
    message: 'Hello from ELORA Backend!'
  });
});

app.get('/api/products', (req, res) => {
  const products = [
    {
      id: 1,
      name: 'ELORA Rose',
      price: 2999,
      description: 'Elegant floral fragrance'
    },
    {
      id: 2,
      name: 'ELORA Oud',
      price: 3999,
      description: 'Premium luxury fragrance'
    },
    {
      id: 3,
      name: 'ELORA Vanilla',
      price: 2499,
      description: 'Warm vanilla fragrance'
    }
  ];

  res.json(products);
});


const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

