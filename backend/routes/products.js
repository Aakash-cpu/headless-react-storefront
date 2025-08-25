const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

/**
 * GET /api/products
 * Query: q (search), category, minPrice, maxPrice, page, limit, sort
 */
router.get('/', async (req, res) => {
  const {
    q = '', category, minPrice, maxPrice,
    page = 1, limit = 12, sort = '-createdAt'
  } = req.query;

  const filter = {};
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Product.find(filter).populate('category').sort(sort).skip(skip).limit(Number(limit)),
    Product.countDocuments(filter)
  ]);

  res.json({
    items,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit))
  });
});

/** GET /api/products/:slug */
router.get('/:slug', async (req, res) => {
  const prod = await Product.findOne({ slug: req.params.slug }).populate('category');
  if (!prod) return res.status(404).json({ message: 'Not found' });
  res.json(prod);
});

module.exports = router;
