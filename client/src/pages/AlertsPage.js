import React, { useEffect, useState } from 'react';
import { getAlerts, deleteAlert, createAlert, getProducts } from '../utils/api';
import toast from 'react-hot-toast';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ productId: '', targetPrice: '', email: 'user@example.com' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filtered, setFiltered] = useState([]);

  const fetchAlerts = () => {
    getAlerts().then(r => { setAlerts(r.data); setLoading(false); });
  };

  useEffect(() => {
    fetchAlerts();
    getProducts({ sortBy: 'name' }).then(r => setProducts(r.data.products));
  }, []);

  useEffect(() => {
    if (searchTerm.trim()) {
      setFiltered(products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 6));
    } else {
      setFiltered([]);
    }
  }, [searchTerm, products]);

  const handleDelete = (id) => {
    deleteAlert(id).then(() => {
      setAlerts(prev => prev.filter(a => a.id !== id));
      toast.success('Alert removed');
    });
  };

  const handleCreate = () => {
    if (!form.productId || !form.targetPrice) {
      toast.error('Please select a product and set a target price');
      return;
    }
    createAlert(form).then(() => {
      toast.success('Price alert created!');
      setShowAdd(false);
      setForm({ productId: '', targetPrice: '', email: 'user@example.com' });
      setSearchTerm('');
      fetchAlerts();
    }).catch(() => toast.error('Failed to create alert'));
  };

  const triggered = alerts.filter(a => a.triggered);
  const pending = alerts.filter(a => !a.triggered);

  if (loading) return <div className="page-pad" style={{ color: 'var(--text-muted)' }}>Loading…</div>;

  return (
    <div className="page-pad">
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card stat-blue">
          <div className="stat-label">Total Alerts</div>
          <div className="stat-value">{alerts.length}</div>
          <div className="stat-sub">Price watchers active</div>
        </div>
        <div className="stat-card stat-green">
          <div className="stat-label">Triggered</div>
          <div className="stat-value">{triggered.length}</div>
          <div className="stat-sub">Price targets reached</div>
        </div>
        <div className="stat-card stat-yellow">
          <div className="stat-label">Watching</div>
          <div className="stat-value">{pending.length}</div>
          <div className="stat-sub">Waiting for price drops</div>
        </div>
      </div>

      <div className="section-header">
        <div className="section-title">🔔 Price Alerts</div>
        <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
          {showAdd ? '✕ Cancel' : '+ New Alert'}
        </button>
      </div>

      {showAdd && (
        <div className="card" style={{ marginBottom: 24, borderColor: 'var(--green)' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Create Price Alert</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 480 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>Search Product</label>
              <div style={{ position: 'relative' }}>
                <input className="input" placeholder="Search for a product…" value={searchTerm}
                  onChange={e => { setSearchTerm(e.target.value); setForm(f => ({ ...f, productId: '' })); }} />
                {filtered.length > 0 && (
                  <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8, zIndex: 20, marginTop: 4, overflow: 'hidden' }}>
                    {filtered.map(p => (
                      <div key={p.id} onClick={() => {
                        setForm(f => ({ ...f, productId: p.id, targetPrice: String(Math.floor(p.minPrice * 0.9)) }));
                        setSearchTerm(p.name);
                        setFiltered([]);
                      }} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', cursor: 'pointer', borderBottom: '1px solid var(--border)' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-2)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        <span style={{ fontSize: 22 }}>{p.image}</span>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 500 }}>{p.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--green)' }}>Best: ₹{p.minPrice}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {form.productId && <div style={{ marginTop: 6, fontSize: 12, color: 'var(--green)' }}>✓ Product selected</div>}
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>Target Price (₹)</label>
              <input className="input" type="number" placeholder="e.g. 250" value={form.targetPrice}
                onChange={e => setForm(f => ({ ...f, targetPrice: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>Email (optional)</label>
              <input className="input" type="email" value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }} onClick={handleCreate}>
              🔔 Create Alert
            </button>
          </div>
        </div>
      )}

      {alerts.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🔔</div>
          <h3>No alerts yet</h3>
          <p style={{ marginTop: 6 }}>Set price alerts to get notified when products drop to your target</p>
        </div>
      ) : (
        <div>
          {triggered.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                ✅ Triggered — Price Reached!
              </div>
              {triggered.map(alert => <AlertCard key={alert.id} alert={alert} onDelete={handleDelete} />)}
            </div>
          )}
          {pending.length > 0 && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                ⏳ Watching
              </div>
              {pending.map(alert => <AlertCard key={alert.id} alert={alert} onDelete={handleDelete} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function AlertCard({ alert, onDelete }) {
  const triggered = alert.triggered;
  const pctAway = alert.currentPrice
    ? Math.round(((alert.currentPrice - alert.targetPrice) / alert.targetPrice) * 100)
    : null;

  return (
    <div className="alert-item" style={{ borderColor: triggered ? 'var(--green)' : 'var(--border)', background: triggered ? 'rgba(63,185,80,0.05)' : 'var(--bg-3)' }}>
      <div className="alert-status-dot" style={{ background: triggered ? 'var(--green)' : 'var(--yellow)', boxShadow: triggered ? '0 0 8px var(--green)' : 'none' }} />
      <span style={{ fontSize: 30 }}>{alert.product?.image || '📦'}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {alert.product?.name || 'Product'}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <span>Target: <strong style={{ color: 'var(--text)' }}>₹{alert.targetPrice}</strong></span>
          <span>Current: <strong style={{ color: triggered ? 'var(--green)' : 'var(--yellow)' }}>₹{alert.currentPrice}</strong></span>
          {!triggered && pctAway > 0 && <span style={{ color: 'var(--text-muted)' }}>{pctAway}% above target</span>}
        </div>
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        {triggered
          ? <span className="badge badge-green">🎉 Triggered!</span>
          : <span className="badge badge-yellow">Watching</span>
        }
        <button className="btn-icon" onClick={() => onDelete(alert.id)} style={{ color: 'var(--red)', fontSize: 16 }}>✕</button>
      </div>
    </div>
  );
}
