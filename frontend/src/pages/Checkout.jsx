import { useState } from 'react';
import useCart from '../store/cart';
import { checkout } from '../api';
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export default function Checkout() {
  const { items, clear, total } = useCart();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  const handlePay = async () => {
    const res = await checkout({ items, email });
    setStatus(res);
    if (res.status === 'mock_ok') clear();
  };

  return (
    <div className="container">
      <h2>Checkout</h2>
      <p>Total: {inr.format(total())}</p>
      <input className="btn" placeholder="Email for receipt" value={email} onChange={e => setEmail(e.target.value)} />
      <div style={{ marginTop:12 }}>
        <button className="btn btn-primary" onClick={handlePay}>Pay (Mock)</button>
      </div>
      {status && <pre style={{ marginTop:12, background:'rgba(0,0,0,.05)', padding:12 }}>{JSON.stringify(status, null, 2)}</pre>}
    </div>
  );
}
