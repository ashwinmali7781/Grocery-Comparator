import React, { useEffect, useState } from 'react';
import { getStats } from '../utils/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: 13 }}>
        <div style={{ fontWeight: 600 }}>{label}</div>
        <div style={{ color: 'var(--green)' }}>Avg ₹{payload[0].value}</div>
      </div>
    );
  }
  return null;
};

export default function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStats().then(r => { setStats(r.data); setLoading(false); });
    const interval = setInterval(() => getStats().then(r => setStats(r.data)), 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return (
    <div className="page-pad">
      <div className="stats-grid">
        {[...Array(4)].map((_, i) => <div key={i} className="stat-card"><div className="skeleton" style={{ height: 20, width: '60%', marginBottom: 8 }} /><div className="skeleton" style={{ height: 36, width: '40%' }} /></div>)}
      </div>
    </div>
  );

  const { totalProducts, totalStores, avgSavings, topDeals, storeStats, activeAlerts, shoppingItems } = stats;

  return (
    <div className="page-pad">
      <div className="stats-grid">
        <div className="stat-card stat-green">
          <div className="stat-label">Products Tracked</div>
          <div className="stat-value">{totalProducts}</div>
          <div className="stat-sub">Across {totalStores} stores</div>
        </div>
        <div className="stat-card stat-yellow">
          <div className="stat-label">Avg Savings</div>
          <div className="stat-value">{avgSavings}%</div>
          <div className="stat-sub">Buying from cheapest</div>
        </div>
        <div className="stat-card stat-blue">
          <div className="stat-label">Active Alerts</div>
          <div className="stat-value">{activeAlerts}</div>
          <div className="stat-sub">Price notifications set</div>
        </div>
        <div className="stat-card stat-purple">
          <div className="stat-label">Shopping List</div>
          <div className="stat-value">{shoppingItems}</div>
          <div className="stat-sub">Items pending</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Top Deals */}
        <div className="card">
          <div className="section-header">
            <div className="section-title">🔥 Top Deals</div>
            <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('compare')}>See All</button>
          </div>
          {topDeals.map(deal => (
            <div key={deal.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 28 }}>{deal.image}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{deal.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  <span style={{ color: 'var(--green)', fontWeight: 700 }}>₹{deal.minPrice}</span>
                  <span style={{ marginLeft: 6, textDecoration: 'line-through' }}>₹{deal.maxPrice}</span>
                </div>
              </div>
              <span className="badge badge-green">Save {deal.savings}%</span>
            </div>
          ))}
        </div>

        {/* Store Avg Prices Chart */}
        <div className="card">
          <div className="section-header">
            <div className="section-title">📊 Store Avg Price</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={storeStats} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="avgPrice" radius={[4, 4, 0, 0]}>
                {storeStats.map((entry, index) => (
                  <Cell key={index} fill={entry.color || 'var(--green)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Store Overview */}
      <div className="card">
        <div className="section-header">
          <div className="section-title">🏪 Store Overview</div>
        </div>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Store</th>
              <th>Products</th>
              <th>Avg Price</th>
              <th>Cheapest</th>
            </tr>
          </thead>
          <tbody>
            {storeStats.sort((a, b) => a.avgPrice - b.avgPrice).map((store, i) => (
              <tr key={store.id} className={i === 0 ? 'cheapest-row' : ''}>
                <td><span style={{ marginRight: 8 }}>{store.logo}</span><strong>{store.name}</strong></td>
                <td><span style={{ color: 'var(--text-muted)' }}>{store.productCount}</span></td>
                <td><span className={`price-cell ${i === 0 ? 'best' : ''}`}>₹{store.avgPrice}</span></td>
                <td>{i === 0 ? <span className="badge badge-green">✓ Best Overall</span> : <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>+₹{store.avgPrice - storeStats.sort((a,b)=>a.avgPrice-b.avgPrice)[0].avgPrice} avg</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
