const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { stores, categories, products, priceAlerts, shoppingList } = require('../data/mockData');

// ─── Products ────────────────────────────────────────────────────────────────
router.get('/products', (req, res) => {
  const { search = '', category = '', store = '', sortBy = 'savings', region = '' } = req.query;

  let filtered = products;

  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }

  if (category) filtered = filtered.filter(p => p.category === category);

  if (store) {
    filtered = filtered.map(p => ({
      ...p,
      storePrices: p.storePrices.filter(s => s.storeId === store)
    })).filter(p => p.storePrices.length > 0);
  }

  if (region) {
    const availableStores = stores.filter(s => s.region === 'all' || s.region === region).map(s => s.id);
    filtered = filtered.map(p => ({
      ...p,
      storePrices: p.storePrices.filter(s => availableStores.includes(s.storeId))
    }));
  }

  // Sort
  if (sortBy === 'savings') filtered.sort((a, b) => b.savings - a.savings);
  else if (sortBy === 'price_asc') filtered.sort((a, b) => a.minPrice - b.minPrice);
  else if (sortBy === 'price_desc') filtered.sort((a, b) => b.minPrice - a.minPrice);
  else if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

  res.json({ products: filtered, total: filtered.length });
});

router.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// ─── Stores ──────────────────────────────────────────────────────────────────
router.get('/stores', (req, res) => {
  res.json(stores);
});

// ─── Categories ──────────────────────────────────────────────────────────────
router.get('/categories', (req, res) => {
  res.json(categories);
});

// ─── Price Alerts ─────────────────────────────────────────────────────────────
router.get('/alerts', (req, res) => {
  const enriched = priceAlerts.map(alert => {
    const product = products.find(p => p.id === alert.productId);
    return { ...alert, product: product ? { name: product.name, image: product.image, minPrice: product.minPrice } : null };
  });
  res.json(enriched);
});

router.post('/alerts', (req, res) => {
  const { productId, targetPrice, email } = req.body;
  if (!productId || !targetPrice) return res.status(400).json({ error: 'productId and targetPrice required' });

  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  // Check if alert already exists
  const exists = priceAlerts.find(a => a.productId === productId && a.email === email);
  if (exists) {
    exists.targetPrice = targetPrice;
    return res.json({ message: 'Alert updated', alert: exists });
  }

  const alert = {
    id: uuidv4(),
    productId,
    targetPrice: Number(targetPrice),
    email: email || 'user@example.com',
    createdAt: new Date().toISOString(),
    triggered: product.minPrice <= Number(targetPrice),
    currentPrice: product.minPrice
  };
  priceAlerts.push(alert);
  res.status(201).json({ message: 'Alert created', alert });
});

router.delete('/alerts/:id', (req, res) => {
  const idx = priceAlerts.findIndex(a => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Alert not found' });
  priceAlerts.splice(idx, 1);
  res.json({ message: 'Alert deleted' });
});

// ─── Shopping List ─────────────────────────────────────────────────────────────
router.get('/shopping-list', (req, res) => {
  const enriched = shoppingList.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product };
  });
  res.json(enriched);
});

router.post('/shopping-list', (req, res) => {
  const { productId, quantity = 1, preferredStore } = req.body;
  if (!productId) return res.status(400).json({ error: 'productId required' });

  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const existing = shoppingList.find(i => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
    return res.json({ message: 'Quantity updated', item: { ...existing, product } });
  }

  const item = { id: uuidv4(), productId, quantity, preferredStore, addedAt: new Date().toISOString(), checked: false };
  shoppingList.push(item);
  res.status(201).json({ message: 'Added to list', item: { ...item, product } });
});

router.patch('/shopping-list/:id', (req, res) => {
  const item = shoppingList.find(i => i.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  Object.assign(item, req.body);
  res.json({ message: 'Updated', item });
});

router.delete('/shopping-list/:id', (req, res) => {
  const idx = shoppingList.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  shoppingList.splice(idx, 1);
  res.json({ message: 'Removed' });
});

// ─── Stats / Dashboard ────────────────────────────────────────────────────────
router.get('/stats', (req, res) => {
  const totalProducts = products.length;
  const avgSavings = Math.round(products.reduce((sum, p) => sum + p.savings, 0) / products.length);
  const topDeals = [...products].sort((a, b) => b.savings - a.savings).slice(0, 5).map(p => ({
    id: p.id, name: p.name, image: p.image, savings: p.savings, minPrice: p.minPrice, maxPrice: p.maxPrice
  }));
  const storeStats = stores.map(store => {
    const prices = products.map(p => p.storePrices.find(s => s.storeId === store.id)?.price).filter(Boolean);
    const avgPrice = prices.length ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;
    return { ...store, avgPrice, productCount: prices.length };
  });
  res.json({ totalProducts, totalStores: stores.length, avgSavings, topDeals, storeStats, activeAlerts: priceAlerts.length, shoppingItems: shoppingList.length });
});

module.exports = router;
