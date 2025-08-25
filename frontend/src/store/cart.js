import { create } from 'zustand';

const persistKey = 'day3_cart';

const useCart = create((set, get) => ({
  items: JSON.parse(localStorage.getItem(persistKey) || '[]'),
  add: (product, qty = 1) => {
    const items = [...get().items];
    const idx = items.findIndex(i => i.slug === product.slug);
    if (idx >= 0) items[idx].qty += qty;
    else items.push({ slug: product.slug, title: product.title, price: product.price, image: product.image, qty });
    localStorage.setItem(persistKey, JSON.stringify(items));
    set({ items });
  },
  remove: (slug) => {
    const items = get().items.filter(i => i.slug !== slug);
    localStorage.setItem(persistKey, JSON.stringify(items));
    set({ items });
  },
  clear: () => { localStorage.setItem(persistKey, '[]'); set({ items: [] }); },
  total: () => get().items.reduce((s, i) => s + i.price * i.qty, 0)
}));

export default useCart;
