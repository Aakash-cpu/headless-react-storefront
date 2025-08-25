import { Link } from 'react-router-dom';
import useCart from '../store/cart';
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export default function Cart() {
  const { items, remove, total, clear } = useCart();
  if (items.length === 0) return (
    <div className="container">
      <p>Your cart is empty.</p>
      <Link to="/" className="btn">Go shopping</Link>
    </div>
  );

  return (
    <div className="container">
      {items.map(i => (
        <div key={i.slug} style={{ display:'flex', gap:12, alignItems:'center', padding:'8px 0', borderBottom:'1px solid var(--border)' }}>
          <img src={i.image} alt={i.title} width="64" height="64" style={{ objectFit:'cover', borderRadius:6 }} loading="lazy" />
          <div style={{ flex:1 }}>
            <div>{i.title}</div>
            <div>Qty: {i.qty}</div>
          </div>
          <div>{inr.format(i.price * i.qty)}</div>
          <button className="btn" onClick={() => remove(i.slug)}>Remove</button>
        </div>
      ))}
      <h3 style={{ marginTop:16 }}>Total: {inr.format(total())}</h3>
      <div className="row" style={{ marginTop: 8 }}>
        <button className="btn" onClick={clear}>Clear</button>
        <Link to="/checkout" className="btn btn-primary">Checkout</Link>
      </div>
    </div>
  );
}
