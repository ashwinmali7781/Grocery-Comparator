import React, { useEffect, useState } from 'react';
import { getProduct, createAlert, addToList } from '../utils/api';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import toast from 'react-hot-toast';

const ChartTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ color: 'var(--text-muted)' }}>{label}</div>
        <div style={{ color: 'var(--green)', fontWeight: 700 }}>₹{payload[0].value}</div>
      </div>
    );
  }
  return null;
};

export default function ProductModal({ productId, stores, onClose }) {
  const [product, setProduct] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);
  const [alertPrice, setAlertPrice] = useState('');
  const [tab, setTab] = useState('compare');

  useEffect(() => {
    getProduct(productId).then(r => {
      setProduct(r.data);
      const cheapest = [...r.data.storePrices].filter(s => s.inStock).sort((a, b) => a.price - b.price)[0];
      setSelectedStore(cheapest?.storeId);
      setAlertPrice(String(Math.floor(cheapest?.price * 0.9 || 0)));
    });
  }, [productId]);

  const handleAddAlert = () => {
    if (!alertPrice) return;
    createAlert({ productId, targetPrice: Number(alertPrice), email: 'user@example.com' })
      .then(() => toast.success('Price alert set!'))
      .catch(() => toast.error('Failed to set alert'));
  };

  const handleAddToList = () => {
    addToList({ productId, quantity: 1, preferredStore: selectedStore })
      .then(() => toast.success(`${product.name} added to list`))
      .catch(() => toast.error('Failed to add'));
  };

  const storeInfo = (id) => stores.find(s => s.id === id) || {};

  if (!product) return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 40 }}>⏳</div>
        <div style={{ marginTop: 12, color: 'var(--text-muted)' }}>Loading product...</div>
      </div>
    </div>
  );

  const sortedPrices = [...product.storePrices].filter(s => s.inStock).sort((a, b) => a.price - b.price);
  const cheapestPrice = sortedPrices[0]?.price;
  const selectedStoreData = product.storePrices.find(s => s.storeId === selectedStore);
  const historyData = selectedStoreData?.priceHistory.slice(-14) || [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span style={{ fontSize: 40 }}>{product.image}</span>
            <div className="modal-title" style={{ marginTop: 8 }}>{product.name}</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
              <span className="tag tag-cat">{product.category}</span>
              <span className="tag tag-cat">{product.unit}</span>
              <span className="badge badge-green">Save up to {product.savings}%</span>
            </div>
          </div>
          <button className="btn-icon" onClick={onClose} style={{ fontSize: 20, marginLeft: 12 }}>✕</button>
        </div>

        <div className="modal-body">
          <div className="tabs">
            {['compare', 'history', 'alert'].map(t => (
              <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                {t === 'compare' ? '🏪 Compare Prices' : t === 'history' ? '📈 Price History' : '🔔 Set Alert'}
              </button>
            ))}
          </div>

          {tab === 'compare' && (
            <div>
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Store</th>
                    <th>Price</th>
                    <th>Delivery</th>
                    <th>Stock</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {sortedPrices.map(sp => {
                    const info = storeInfo(sp.storeId);
                    const isBest = sp.price === cheapestPrice;
                    return (
                      <tr key={sp.storeId} className={isBest ? 'cheapest-row' : ''}>
                        <td>
                          <span style={{ marginRight: 6 }}>{info.logo}</span>
                          <strong>{info.name}</strong>
                          {isBest && <span className="badge badge-green" style={{ marginLeft: 8, fontSize: 11 }}>Best</span>}
                        </td>
                        <td><span className={`price-cell ${isBest ? 'best' : ''}`}>₹{sp.price}</span></td>
                        <td><span style={{ fontSize: 13, color: 'var(--text-muted)' }}>⚡ {sp.delivery}</span></td>
                        <td><span className={`badge ${sp.inStock ? 'badge-green' : 'badge-red'}`}>{sp.inStock ? 'In Stock' : 'Out'}</span></td>
                        <td>
                          <input type="radio" name="store" checked={selectedStore === sp.storeId}
                            onChange={() => setSelectedStore(sp.storeId)} style={{ accentColor: 'var(--green)' }} />
                        </td>
                      </tr>
                    );
                  })}
                  {product.storePrices.filter(s => !s.inStock).map(sp => {
                    const info = storeInfo(sp.storeId);
                    return (
                      <tr key={sp.storeId} style={{ opacity: 0.45 }}>
                        <td><span style={{ marginRight: 6 }}>{info.logo}</span>{info.name}</td>
                        <td><span className="price-cell">₹{sp.price}</span></td>
                        <td>—</td>
                        <td><span className="badge badge-red">Out of Stock</span></td>
                        <td></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
                <button className="btn btn-primary" onClick={handleAddToList}>
                  🛒 Add to Shopping List
                </button>
                <button className="btn btn-secondary" onClick={() => setTab('alert')}>
                  🔔 Set Price Alert
                </button>
              </div>
            </div>
          )}

          {tab === 'history' && (
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                {product.storePrices.map(sp => {
                  const info = storeInfo(sp.storeId);
                  return (
                    <button key={sp.storeId}
                      className={`btn btn-sm ${selectedStore === sp.storeId ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setSelectedStore(sp.storeId)}>
                      {info.logo} {info.name}
                    </button>
                  );
                })}
              </div>
              {historyData.length > 0 ? (
                <div>
                  <div style={{ marginBottom: 8, fontSize: 13, color: 'var(--text-muted)' }}>
                    Last 14 days — {storeInfo(selectedStore).name}
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={historyData}>
                      <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" />
                      <XAxis dataKey="date" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false}
                        tickFormatter={d => d.slice(5)} />
                      <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} width={45}
                        tickFormatter={v => `₹${v}`} domain={['auto', 'auto']} />
                      <Tooltip content={<ChartTooltip />} />
                      <Line type="monotone" dataKey="price" stroke="var(--green)" strokeWidth={2} dot={false} activeDot={{ r: 5, fill: 'var(--green)' }} />
                    </LineChart>
                  </ResponsiveContainer>
                  <div style={{ display: 'flex', gap: 20, marginTop: 12, fontSize: 13 }}>
                    <div><span style={{ color: 'var(--text-muted)' }}>14d Low: </span><strong style={{ color: 'var(--green)' }}>₹{Math.min(...historyData.map(h => h.price))}</strong></div>
                    <div><span style={{ color: 'var(--text-muted)' }}>14d High: </span><strong style={{ color: 'var(--red)' }}>₹{Math.max(...historyData.map(h => h.price))}</strong></div>
                    <div><span style={{ color: 'var(--text-muted)' }}>Current: </span><strong>₹{selectedStoreData?.price}</strong></div>
                  </div>
                </div>
              ) : <div className="empty-state"><div className="icon">📉</div><h3>No history</h3></div>}
            </div>
          )}

          {tab === 'alert' && (
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 20 }}>
                Get notified when the price drops below your target. Current best price is <strong style={{ color: 'var(--green)' }}>₹{cheapestPrice}</strong>.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 400 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>Target Price (₹)</label>
                  <input className="input" type="number" value={alertPrice} onChange={e => setAlertPrice(e.target.value)}
                    placeholder={`e.g. ${Math.floor(cheapestPrice * 0.9)}`} />
                </div>
                <button className="btn btn-primary" onClick={handleAddAlert} style={{ alignSelf: 'flex-start' }}>
                  🔔 Set Alert
                </button>
                {alertPrice && Number(alertPrice) >= cheapestPrice && (
                  <div style={{ fontSize: 13, color: 'var(--yellow)', background: 'var(--yellow-dim)', padding: '8px 12px', borderRadius: 8 }}>
                    ⚠ Target is above current price. Alert will trigger immediately!
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
