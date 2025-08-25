
# Headless Shop — Node/Express API + React Storefront

A minimal, **headless e‑commerce** stack: a REST API (Node.js + Express + MongoDB) and a React (Vite) storefront. Includes product search/filter, product detail, cart with localStorage, and a mock checkout (drop-in Stripe ready). Images can be **remote (Pexels/Unsplash)** or **served locally** from the API.

<p align="center">
  <img alt="Node" src="https://img.shields.io/badge/Node-18+-339933?logo=node.js&logoColor=white">
  <img alt="Express" src="https://img.shields.io/badge/Express-4-black?logo=express&logoColor=white">
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-6+-47A248?logo=mongodb&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white">
</p>

---

## ✨ Features
- **Headless API**: products, categories, search/filter, pagination
- **Storefront**: product grid, product detail, cart (Zustand + localStorage), mock checkout
- **Images**: Use **remote CDN** URLs (Pexels/Unsplash) or **local files** served from `/images`
- **DX**: Nodemon, clean project structure, seed scripts
- **Stripe-ready** (optional): test checkout drop-in

---

## 🧭 Monorepo Structure
```
day3-headless-shop/
├─ backend/                  # Node/Express + MongoDB
│  ├─ index.js               # server + routes + static /images
│  ├─ db.js                  # mongoose connection
│  ├─ models/                # Category, Product
│  ├─ routes/                # /api/products, /api/categories
│  ├─ public/images/         # local product images (served at /images/*)
│  ├─ products.json          # catalog (remote URLs or local filenames)
│  ├─ scripts/seed-from-json.js
│  ├─ seed.js                # small demo seed
│  └─ .env                   # PORT, MONGO_URI, (Stripe optional)
└─ frontend/                 # React + Vite storefront
   └─ src/
      ├─ pages/              # Home, Product, Cart, Checkout
      ├─ components/         # Navbar, ProductCard
      ├─ store/              # cart (Zustand)
      └─ api.js              # Axios client (baseURL -> backend)
```

---

## 🚀 Quick Start

> Prereqs: Node 18+, MongoDB running locally (or change `MONGO_URI`), two terminals.

### 1) Backend (API)
```bash
cd backend
npm install

# Option A — small demo (3 items)
npm run seed

# Option B — full catalog from products.json
# (Use remote CDN links or local files in public/images/)
npm run seed:json

npm run dev      # http://localhost:5000
```
Health check: `GET http://localhost:5000/api/health` → `{ "ok": true }`

### 2) Frontend (React)
```bash
cd ../frontend
npm install
npm run dev      # http://localhost:5173
```
> If you change backend port/host, update `frontend/src/api.js -> baseURL`.

---

## 🖼️ Product Images

### Option A — Remote CDN (Recommended)
Put **direct** image links in `backend/products.json` (already prepared). Example:
```json
{
  "title": "Classic White Tee",
  "slug": "classic-white-tee",
  "image": "https://images.pexels.com/photos/12039633/pexels-photo-12039633.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "category": "t-shirts",
  "price": 499
}
```

### Option B — Local Files
1. Drop files into `backend/public/images/` → e.g., `white-tee.jpg`  
2. Set `"image": "/images/white-tee.jpg"` in `products.json`  
3. Re-seed: `npm run seed:json`  
4. File will serve at `http://localhost:5000/images/white-tee.jpg`

> Verify all local files exist:
```bash
cd backend
node ../verify-images.js
```

---

## 🔌 API Endpoints
**Base**: `http://localhost:5000/api`

- `GET /health` → `{ ok: true }`
- `GET /products` — query: `q`, `category`, `minPrice`, `maxPrice`, `page`, `limit`, `sort`
- `GET /products/:slug`
- `GET /categories`
- `GET /categories/:slug/products`
- `POST /checkout` — mock `{ status, orderId }` (Stripe example below)

**Examples**
```bash
# Full list (paginated)
curl "http://localhost:5000/api/products?page=1&limit=12"

# Search T-Shirts under ₹800
curl "http://localhost:5000/api/products?q=tee&maxPrice=800"

# Product by slug
curl "http://localhost:5000/api/products/classic-white-tee"
```

---

## 💾 Seeding the Catalog
- **Demo seed** (few items): `npm run seed`
- **Custom/Full catalog** (from `products.json`): `npm run seed:json`

`products.json` fields:
```json
{
  "title": "Minimalist Leather Watch",
  "slug": "minimalist-leather-watch",
  "description": "40mm analog watch with leather strap",
  "price": 2999,
  "currency": "INR",
  "image": "https://... or /images/...",
  "category": "watches",
  "stock": 25,
  "rating": 4.3
}
```

---

## 💳 Optional — Stripe Checkout (Test Mode)
1. `cd backend && npm i stripe`
2. In `.env`:
```
STRIPE_SECRET_KEY=sk_test_xxx
FRONTEND_URL=http://localhost:5173
```
3. Replace the mock `/api/checkout` in `backend/index.js` with the Stripe version (pre-written snippet in the docs).  
4. Frontend `Checkout.jsx` already redirects to `res.url` if present.

---

## ⚙️ Configuration
**backend/.env**
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/day3_headless_shop
# STRIPE_SECRET_KEY=sk_test_xxx
# FRONTEND_URL=http://localhost:5173
```

**frontend/src/api.js**
```js
export const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});
```

---

## 🧪 Tech Stack
- **Backend**: Node.js, Express, Mongoose, Morgan, CORS, Dotenv
- **DB**: MongoDB
- **Frontend**: React 18, Vite, Axios, React Router, Zustand

---

## 🧱 Roadmap
- Admin auth + product CRUD
- Image upload (Cloudinary) & thumbnails
- Faceted filters & sorting UI
- Stripe webhooks for order status
- SEO pass / SSR (Next.js) variant

---

## 🤝 Contributing
PRs welcome! Please lint/format and keep features small & focused.

---

## 📄 License
MIT — see `LICENSE` (add one if missing).

---

## 📸 Credits
Product photos via **Pexels** and **Unsplash** (free for commercial use; attribution appreciated but not required).  
Do not resell the photos as standalone files. Check their latest licenses:
- https://www.pexels.com/license/
- https://unsplash.com/license/
