import { Link } from 'react-router-dom';
import useCart from '../store/cart';
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export default function ProductCard({ p }) {
  const add = useCart(s => s.add);
  return (
    <div className="card">
      <Link to={`/product/${p.slug}`} className="img-wrap">
        <img className="img" src={p.image} alt={p.title} loading="lazy" decoding="async" />
      </Link>
      <div className="card-body">
        <h3 className="card-title">{p.title}</h3>
        <p className="card-price">{inr.format(p.price)}</p>
        <div className="row">
          <Link to={`/product/${p.slug}`} className="btn btn-ghost">View</Link>
          <button className="btn btn-primary" onClick={() => add(p, 1)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
