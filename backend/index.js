const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const { connectDB } = require('./db');
const path = require('path');

dotenv.config();

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Serve local product images
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api/products', require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));

// (Optional) Stripe checkout mock — returns success directly
app.post('/api/checkout', async (req, res) => {
  // payload: { items: [{slug, qty}], email }
  res.json({ status: 'mock_ok', orderId: 'ORDER-' + Date.now() });
});

const port = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI)
  .then(() => app.listen(port, () => console.log(`🚀 API on http://localhost:${port}`)))
  .catch((e) => {
    console.error('DB error:', e.message);
    process.exit(1);
  });
