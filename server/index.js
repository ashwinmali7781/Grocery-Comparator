require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
const apiRoutes = require('./routes/api');
const compareRoute = require('./routes/compare');
const { products, priceAlerts } = require('./data/mockData');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api', apiRoutes);

// Multi-platform compare endpoint: GET /compare?query=milk
app.use('/compare', compareRoute);

// Simulate live price updates every 2 minutes
cron.schedule('*/2 * * * *', () => {
  products.forEach(product => {
    product.storePrices.forEach(sp => {
      const change = (Math.random() - 0.5) * 0.05 * sp.price;
      sp.price = Math.max(1, Math.round((sp.price + change) * 100) / 100);
      const today = new Date().toISOString().split('T')[0];
      const last = sp.priceHistory[sp.priceHistory.length - 1];
      if (last.date === today) last.price = sp.price;
      else sp.priceHistory.push({ date: today, price: sp.price });
    });
    const prices = product.storePrices.filter(s => s.inStock).map(s => s.price);
    product.minPrice = Math.min(...prices);
    product.maxPrice = Math.max(...prices);
    product.savings = Math.round(((product.maxPrice - product.minPrice) / product.maxPrice) * 100);
  });

  // Check and trigger alerts
  priceAlerts.forEach(alert => {
    const product = products.find(p => p.id === alert.productId);
    if (product) {
      alert.currentPrice = product.minPrice;
      alert.triggered = product.minPrice <= alert.targetPrice;
    }
  });

  console.log(`[${new Date().toLocaleTimeString()}] Prices updated`);
});

app.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`🛒 Grocery Comparator API running on http://localhost:${PORT}`);
});
