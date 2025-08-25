import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProduct } from '../api';
import useCart from '../store/cart';

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export default function Product() {
  const { slug } = useParams();
  const [p, setP] = useState(null);
  const add = useCart(s => s.add);

  useEffect(() => { getProduct(slug).then(setP); }, [slug]);

  if (!p) return <div className="container"><p>Loading...</p></div>;
  return (
    <div className="container" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
      <img src={p.image} alt={p.title} style={{ width:'100%', maxHeight: 520, objectFit:'cover', borderRadius:12 }} loading="lazy" />
      <div>
        <h1 style={{ marginTop:0 }}>{p.title}</h1>
        <p style={{ fontWeight:700 }}>{inr.format(p.price)}</p>
        <p>{p.description}</p>
        <button className="btn btn-primary" onClick={() => add(p, 1)}>Add to cart</button>
      </div>
    </div>
  );
}
