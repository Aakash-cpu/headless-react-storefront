const dotenv = require('dotenv');
const { connectDB } = require('./db');
const Category = require('./models/Category');
const Product = require('./models/Product');

dotenv.config();

async function run() {
  await connectDB(process.env.MONGO_URI);

  await Category.deleteMany({});
  await Product.deleteMany({});

  const cats = await Category.insertMany([
    { name: 'T-Shirts', slug: 't-shirts' },
    { name: 'Hoodies', slug: 'hoodies' },
    { name: 'Accessories', slug: 'accessories' }
  ]);

  const byName = (n) => cats.find(c => c.name === n)._id;

  await Product.insertMany([
    {
      title: 'Classic White Tee',
      slug: 'classic-white-tee',
      description: 'Soft cotton tee. Unisex fit.',
      price: 499,
      currency: 'INR',
      image: '/images/tshirt-white.jpg',
      category: byName('T-Shirts'),
      stock: 50, rating: 4.4
    },
    {
      title: 'Black Hoodie',
      slug: 'black-hoodie',
      description: 'Cozy fleece hoodie.',
      price: 1499,
      currency: 'INR',
      image: '/images/hoodie-black.jpg',
      category: byName('Hoodies'),
      stock: 30, rating: 4.6
    },
    {
      title: 'Canvas Tote',
      slug: 'canvas-tote',
      description: 'Durable tote for daily use.',
      price: 399,
      currency: 'INR',
      image: '/images/bag-canvas-tote.jpg',
      category: byName('Accessories'),
      stock: 100, rating: 4.2
    }
  ]);

  console.log('✅ Seeded categories & products (using local images names)');
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
