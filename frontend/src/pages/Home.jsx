import { useEffect, useState } from 'react';
import { getProducts, getCategories } from '../api';
import ProductCard from '../components/ProductCard';

function SkeletonCard() {
  return (
    <div className="card" role="status" aria-label="Loading">
      <div className="img skeleton" style={{ aspectRatio: '1 / 1' }} />
      <div className="card-body">
        <div className="skeleton" style={{ height: 18, width: '70%', margin: '8px 0' }} />
        <div className="skeleton" style={{ height: 14, width: 80, marginBottom: 10 }} />
        <div className="row">
          <div className="skeleton" style={{ height: 36, width: 70, borderRadius: 10 }} />
          <div className="skeleton" style={{ height: 36, width: 100, borderRadius: 10 }} />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [data, setData] = useState({ items: [], page: 1, pages: 1, total: 0 });
  const [cats, setCats] = useState([]);
  const [query, setQuery] = useState({ q:'', category:'', page:1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => { getCategories().then(setCats); }, []);
  useEffect(() => {
    setLoading(true);
    getProducts(query).then(res => { setData(res); setLoading(false); });
  }, [query]);

  return (
    <div className="container">
      <div className="hero">
        <h1>Headless Shop</h1>
        <p className="muted">Minimal headless e-commerce: API + React storefront.</p>
      </div>

      <div className="controls">
        <input
          placeholder="Search products..."
          value={query.q}
          onChange={e => setQuery(q => ({...q, q: e.target.value, page:1}))}
          className="btn" style={{ flex: 1, minWidth: 240 }}
          aria-label="Search products"
        />
        <select
          value={query.category}
          onChange={e => setQuery(q => ({...q, category: e.target.value, page:1}))}
          className="btn" style={{ minWidth: 180 }}
          aria-label="Filter by category"
        >
          <option value="">All categories</option>
          {cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>

      <div className="grid">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          : data.items.map(p => <ProductCard key={p._id} p={p} />)}
      </div>

      {!loading && (
        <div className="row" style={{ justifyContent: 'center', marginTop: 18 }}>
          <button className="btn" disabled={data.page<=1} onClick={() => setQuery(q => ({...q, page: q.page-1}))}>Prev</button>
          <span className="muted">Page {data.page} / {data.pages}</span>
          <button className="btn" disabled={data.page>=data.pages} onClick={() => setQuery(q => ({...q, page: q.page+1}))}>Next</button>
        </div>
      )}
    </div>
  );
}
