import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

// Compare API lives at /compare (not under /api)
const compareApi = axios.create({ baseURL: 'http://localhost:5000' });

/**
 * Search products across platforms.
 * @param {string} query  — search term
 * @param {string} mode   — 'all' | 'grocery' | 'ecommerce'
 */
export const compareProducts = (query, mode = 'all') =>
  compareApi.get('/compare', { params: { query, mode } });

export const getProducts = (params) => api.get('/products', { params });
export const getProduct = (id) => api.get(`/products/${id}`);
export const getStores = () => api.get('/stores');
export const getCategories = () => api.get('/categories');
export const getStats = () => api.get('/stats');

export const getAlerts = () => api.get('/alerts');
export const createAlert = (data) => api.post('/alerts', data);
export const deleteAlert = (id) => api.delete(`/alerts/${id}`);

export const getShoppingList = () => api.get('/shopping-list');
export const addToList = (data) => api.post('/shopping-list', data);
export const updateListItem = (id, data) => api.patch(`/shopping-list/${id}`, data);
export const removeFromList = (id) => api.delete(`/shopping-list/${id}`);

export default api;
