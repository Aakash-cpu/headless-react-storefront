const express = require('express');
const Category = require('../models/Category');
const Product = require('../models/Product');
const router = express.Router();

/** GET /api/categories */
router.get('/', async (_req, res) => {
  const cats = await Category.find({}).sort('name');
  res.json(cats);
});

/** GET /api/categories/:slug/products */
router.get('/:slug/products', async (req, res) => {
  const cat = await Category.findOne({ slug: req.params.slug });
  if (!cat) return res.status(404).json({ message: 'Category not found' });
  const items = await Product.find({ category: cat._id }).populate('category');
  res.json({ category: cat, items });
});

module.exports = router;
