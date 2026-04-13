import React, { useEffect, useState } from 'react';
import { getShoppingList, updateListItem, removeFromList } from '../utils/api';
import toast from 'react-hot-toast';

export default function ShoppingList({ stores }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = () => {
    getShoppingList().then(r => { setItems(r.data); setLoading(false); });
  };

  useEffect(() => { fetchList(); }, []);

  const toggleCheck = (item) => {
    updateListItem(item.id, { checked: !item.checked })
      .then(() => setItems(prev => prev.map(i => i.id === item.id ? { ...i, checked: !i.checked } : i)));
  };

  const changeQty = (item, delta) => {
    const newQty = Math.max(1, item.quantity + delta);
    updateListItem(item.id, { quantity: newQty })
      .then(() => setItems(prev => prev.map(i => i.id === item.id ? { ...i, quantity: newQty } : i)));
  };

  const remove = (id) => {
    removeFromList(id).then(() => {
      setItems(prev => prev.filter(i => i.id !== id));
      toast.success('Removed from list');
    });
  };

  const storeInfo = (id) => stores.find(s => s.id === id) || { name: 'Any', logo: '🏪' };

  const unchecked = items.filter(i => !i.checked);
  const checked = items.filter(i => i.checked);

  const totalMin = items.reduce((sum, item) => {
    if (!item.product) return sum;
    return sum + item.product.minPrice * item.quantity;
  }, 0);

  const totalMax = items.reduce((sum, item) => {
    if (!item.product) return sum;
    return sum + item.product.maxPrice * item.quantity;
  }, 0);

  if (loading) return <div className="page-pad"><div style={{ color: 'var(--text-muted)' }}>Loading…</div></div>;

  return (
    <div className="page-pad">
      {items.length > 0 && (
        <div className="stats-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card stat-green">
            <div className="stat-label">Best Case Total</div>
            <div className="stat-value">₹{Math.round(totalMin)}</div>
            <div className="stat-sub">Buying from cheapest stores</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Worst Case Total</div>
            <div className="stat-value" style={{ color: 'var(--red)' }}>₹{Math.round(totalMax)}</div>
            <div className="stat-sub">Buying from priciest stores</div>
          </div>
          <div className="stat-card stat-yellow">
            <div className="stat-label">Potential Savings</div>
            <div className="stat-value">₹{Math.round(totalMax - totalMin)}</div>
            <div className="stat-sub">By comparing prices</div>
          </div>
          <div className="stat-card stat-blue">
            <div className="stat-label">Items</div>
            <div className="stat-value">{items.length}</div>
            <div className="stat-sub">{checked.length} checked off</div>
          </div>
        </div>
      )}

      {items.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🛒</div>
          <h3>Your shopping list is empty</h3>
          <p style={{ marginTop: 6 }}>Add products from the Compare page</p>
        </div>
      ) : (
        <div className="grid-2">
          <div>
            <div className="section-header">
              <div className="section-title">🛒 To Buy ({unchecked.length})</div>
              {checked.length > 0 && (
                <button className="btn btn-secondary btn-sm"
                  onClick={() => { checked.forEach(i => remove(i.id)); }}>
                  Clear checked
                </button>
              )}
            </div>
            <div className="card" style={{ padding: 0 }}>
              {unchecked.length === 0 ? (
                <div style={{ padding: 28, textAlign: 'center', color: 'var(--text-muted)' }}>
                  🎉 All done! Everything checked off.
                </div>
              ) : unchecked.map(item => (
                <div key={item.id} className="list-item">
                  <input type="checkbox" checked={false} onChange={() => toggleCheck(item)}
                    style={{ width: 18, height: 18, accentColor: 'var(--green)', cursor: 'pointer', flexShrink: 0 }} />
                  <span style={{ fontSize: 28 }}>{item.product?.image}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="item-name" style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.product?.name}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', gap: 10, marginTop: 2 }}>
                      <span style={{ color: 'var(--green)', fontWeight: 700 }}>₹{item.product?.minPrice}</span>
                      {item.preferredStore && <span>{storeInfo(item.preferredStore).logo} {storeInfo(item.preferredStore).name}</span>}
                    </div>
                  </div>
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => changeQty(item, -1)}>−</button>
                    <span style={{ fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{item.quantity}</span>
                    <button className="qty-btn" onClick={() => changeQty(item, 1)}>+</button>
                  </div>
                  <div style={{ textAlign: 'right', minWidth: 56 }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--green)' }}>
                      ₹{Math.round((item.product?.minPrice || 0) * item.quantity)}
                    </div>
                  </div>
                  <button className="btn-icon" onClick={() => remove(item.id)} style={{ color: 'var(--red)', fontSize: 14 }}>✕</button>
                </div>
              ))}
            </div>

            {checked.length > 0 && (
              <div style={{ marginTop: 20 }}>
                <div className="section-header">
                  <div className="section-title" style={{ color: 'var(--text-muted)', fontSize: 15 }}>✓ Done ({checked.length})</div>
                </div>
                <div className="card" style={{ padding: 0, opacity: 0.6 }}>
                  {checked.map(item => (
                    <div key={item.id} className="list-item checked">
                      <input type="checkbox" checked={true} onChange={() => toggleCheck(item)}
                        style={{ width: 18, height: 18, accentColor: 'var(--green)', cursor: 'pointer', flexShrink: 0 }} />
                      <span style={{ fontSize: 24 }}>{item.product?.image}</span>
                      <div style={{ flex: 1 }}>
                        <div className="item-name" style={{ fontWeight: 500, fontSize: 14 }}>{item.product?.name}</div>
                      </div>
                      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>×{item.quantity}</span>
                      <button className="btn-icon" onClick={() => remove(item.id)} style={{ color: 'var(--red)', fontSize: 14 }}>✕</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Best store recommendation */}
          <div>
            <div className="section-header">
              <div className="section-title">💡 Smart Suggestion</div>
            </div>
            <div className="card">
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>
                Based on your list, here's where to shop to save the most:
              </p>
              {stores.map(store => {
                const total = unchecked.reduce((sum, item) => {
                  if (!item.product) return sum;
                  const sp = item.product.storePrices?.find(s => s.storeId === store.id);
                  return sum + (sp?.inStock ? sp.price * item.quantity : 0);
                }, 0);
                const coverage = unchecked.filter(item => {
                  const sp = item.product?.storePrices?.find(s => s.storeId === store.id);
                  return sp?.inStock;
                }).length;
                if (coverage === 0) return null;
                return (
                  <div key={store.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 24 }}>{store.logo}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{store.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{coverage}/{unchecked.length} items available</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>₹{Math.round(total)}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>for {coverage} items</div>
                    </div>
                  </div>
                );
              }).filter(Boolean)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
