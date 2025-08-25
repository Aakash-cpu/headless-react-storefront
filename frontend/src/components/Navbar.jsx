import { Link } from 'react-router-dom';
import useCart from '../store/cart';

export default function Navbar() {
  const items = useCart(s => s.items);
  const count = items.reduce((s, i) => s + i.qty, 0);

  const toggleTheme = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  const theme = typeof document !== 'undefined'
    ? document.documentElement.getAttribute('data-theme') || 'light'
    : 'light';

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">Headless Shop</Link>
        <div className="row">
          <button className="btn theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <Link to="/cart" className="btn btn-ghost">
            Cart <span className="cart-pill">{count}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
