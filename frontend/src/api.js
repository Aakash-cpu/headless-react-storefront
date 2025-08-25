import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export async function getProducts(params = {}) {
  const { data } = await api.get('/products', { params });
  return data;
}
export async function getProduct(slug) {
  const { data } = await api.get(`/products/${slug}`);
  return data;
}
export async function getCategories() {
  const { data } = await api.get('/categories');
  return data;
}
export async function checkout(payload) {
  const { data } = await api.post('/checkout', payload);
  return data;
}
