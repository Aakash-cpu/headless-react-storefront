const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const { connectDB } = require('../db');
const Category = require('../models/Category');
const Product = require('../models/Product');

dotenv.config();

async function run() {
  await connectDB(process.env.MONGO_URI);

  const dataPath = path.join(__dirname, '..', 'products.json');
  const raw = fs.readFileSync(dataPath, 'utf-8');
  const items = JSON.parse(raw);

  const catMap = {};
  for (const it of items) {
    const slug = String(it.category).toLowerCase();
    if (!catMap[slug]) {
      let cat = await Category.findOne({ slug });
      if (!cat) {
        const name = slug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
        cat = await Category.create({ name, slug });
      }
      catMap[slug] = cat._id;
    }
  }

  await Product.deleteMany({});

  const docs = items.map(it => ({
    title: it.title,
    slug: it.slug,
    description: it.description || '',
    price: Number(it.price) || 0,
    currency: it.currency || 'INR',
    image: it.image,
    category: catMap[String(it.category).toLowerCase()],
    stock: Number(it.stock) || 0,
    rating: Number(it.rating) || 0
  }));

  await Product.insertMany(docs);
  console.log(`✅ Imported ${docs.length} products from products.json`);
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
