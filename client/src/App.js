import React, { useEffect, useState } from 'react';
import './index.css';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
import ComparePage from './pages/ComparePage';
import ShoppingList from './pages/ShoppingList';
import AlertsPage from './pages/AlertsPage';
import { getStores, getCategories } from './utils/api';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'compare', label: 'Multi-Platform Compare', icon: '🔍' },
  { id: 'list', label: 'Shopping List', icon: '🛒' },
  { id: 'alerts', label: 'Price Alerts', icon: '🔔' },
];

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  compare: 'Multi-Platform Compare',
  list: 'Shopping List',
  alerts: 'Price Alerts',
};

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [stores, setStores] = useState([]);
  const [categories, setCategories] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    getStores().then(r => setStores(r.data));
    getCategories().then(r => setCategories(r.data));
    // Tick last updated every 2 min to match server cron
    const interval = setInterval(() => setLastUpdated(new Date()), 120000);
    return () => clearInterval(interval);
  }, []);

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard onNavigate={setPage} />;
      case 'compare': return <ComparePage />;
      case 'list': return <ShoppingList stores={stores} />;
      case 'alerts': return <AlertsPage />;
      default: return <Dashboard onNavigate={setPage} />;
    }
  };

  return (
    <>
      <Toaster position="top-right" toastOptions={{
        style: { background: 'var(--bg-3)', color: 'var(--text)', border: '1px solid var(--border)', fontFamily: 'DM Sans, sans-serif', fontSize: 14 },
        success: { iconTheme: { primary: 'var(--green)', secondary: '#000' } },
      }} />
      <div className="app-shell">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-mark">
              🛒 GrocerIQ
            </div>
            <span className="logo-sub">Smart Price Comparator</span>
          </div>
          <nav className="sidebar-nav">
            {NAV.map(item => (
              <button
                key={item.id}
                className={`nav-item ${page === item.id ? 'active' : ''}`}
                onClick={() => setPage(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
          <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Tracked Stores
            </div>
            {stores.map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', fontSize: 13, color: 'var(--text-muted)' }}>
                <span>{s.logo}</span> {s.name}
              </div>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <div className="main-content">
          <header className="topbar">
            <h1 className="page-title">{PAGE_TITLES[page]}</h1>
            <div className="live-indicator">
              <div className="live-dot" />
              Live · Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </header>
          {renderPage()}
        </div>
      </div>
    </>
  );
}
