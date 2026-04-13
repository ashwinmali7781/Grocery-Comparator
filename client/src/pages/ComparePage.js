import React, { useState, useCallback, useRef } from 'react';
import { compareProducts } from '../utils/api';

// ── Platform brand colours ────────────────────────────────────────────────────
const PLATFORM_META = {
  Amazon:             { color: '#FF9900', emoji: '🟠', bg: '#1a1200' },
  Flipkart:           { color: '#2874F0', emoji: '🔵', bg: '#00102a' },
  Blinkit:            { color: '#F8C200', emoji: '⚡', bg: '#1a1500' },
  BigBasket:          { color: '#84CC16', emoji: '🛒', bg: '#0d1f00' },
  Meesho:             { color: '#F43F5E', emoji: '🩷', bg: '#1f0010' },
  Myntra:             { color: '#FF3F6C', emoji: '👗', bg: '#1f0010' },
  Snapdeal:           { color: '#E40046', emoji: '🔴', bg: '#1a0008' },
  AJIO:               { color: '#c0c0c0', emoji: '🖤', bg: '#111111' },
  IndiaMart:          { color: '#2563EB', emoji: '🏭', bg: '#00102a' },
  eBay:               { color: '#E53238', emoji: '🌐', bg: '#1a0008' },
  'TATA CLiQ':        { color: '#6D28D9', emoji: '💜', bg: '#0d0020' },
  ShopClues:          { color: '#F97316', emoji: '🟡', bg: '#1a0e00' },
  FirstCry:           { color: '#EC4899', emoji: '🍼', bg: '#1f0015' },
  'Reliance Digital': { color: '#1E3A8A', emoji: '📱', bg: '#000f2a' },
  Croma:              { color: '#059669', emoji: '🟢', bg: '#001a10' },
};

function deliveryToMinutes(str = '') {
  if (!str) return Infinity;
  const s = str.toLowerCase();
  const num = parseFloat(s);
  if (isNaN(num)) return Infinity;
  if (s.includes('min')) return num;
  if (s.includes('hr') || s.includes('hour')) return num * 60;
  if (s.includes('day')) return num * 1440;
  return num;
}

function generateMockHistory(basePrice) {
  const pts = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const jitter = (Math.random() - 0.48) * basePrice * 0.1;
    pts.push({
      label: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      price: Math.max(1, Math.round(basePrice + jitter)),
    });
  }
  return pts;
}

function Sparkline({ history, color = '#6366f1' }) {
  if (!history || history.length < 2) return null;
  const W = 160, H = 44, PAD = 4;
  const prices = history.map(h => h.price);
  const min = Math.min(...prices), max = Math.max(...prices);
  const range = max - min || 1;
  const sx = i => PAD + (i / (prices.length - 1)) * (W - PAD * 2);
  const sy = p => H - PAD - ((p - min) / range) * (H - PAD * 2);
  const d = prices.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(i).toFixed(1)},${sy(p).toFixed(1)}`).join(' ');
  const area = `${d} L${sx(prices.length - 1)},${H} L${sx(0)},${H} Z`;
  const gid = `g${color.replace('#', '')}`;
  return (
    <svg width={W} height={H} style={{ display: 'block' }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {prices.map((p, i) => (
        <circle key={i} cx={sx(i)} cy={sy(p)} r={i === prices.length - 1 ? 3.5 : 2}
          fill={i === prices.length - 1 ? color : '#161622'} stroke={color} strokeWidth="1.5" />
      ))}
    </svg>
  );
}

function Badge({ type }) {
  const map = {
    bestPrice:       { label: '🏷️ Best Price',       bg: '#14532d', color: '#86efac' },
    topRated:        { label: '⭐ Top Rated',          bg: '#1e1b4b', color: '#a5b4fc' },
    fastestDelivery: { label: '⚡ Fastest Delivery',  bg: '#431407', color: '#fdba74' },
  };
  const cfg = map[type];
  if (!cfg) return null;
  return (
    <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 20,
      fontSize: 11, fontWeight: 700, letterSpacing: '0.03em',
      background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}44` }}>
      {cfg.label}
    </span>
  );
}

// ─── Platform pill ────────────────────────────────────────────────────────────
function PlatformPill({ platform }) {
  const meta = PLATFORM_META[platform] || { color: '#888', emoji: '🔗', bg: '#111' };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px', borderRadius: 20, fontSize: 11, fontWeight: 600,
      background: meta.bg, color: meta.color,
      border: `1px solid ${meta.color}55`,
    }}>
      {meta.emoji} {platform}
    </span>
  );
}

// ─── Product group card ───────────────────────────────────────────────────────
function ProductGroupCard({ group }) {
  const { listings, productName, brand, image, bestPrice, bestPlatform,
          fastestDelivery, fastestPlatform, topRating, topRatedPlatform } = group;
  const [showHistory, setShowHistory] = useState(false);
  const [hoveredRow, setHoveredRow] = useState(null);

  const cheapestListing = listings.find(l => l.platform === bestPlatform) || listings[0];
  const topRatedListing = listings.find(l => l.platform === topRatedPlatform) || listings[0];
  const fastestListing  = listings.find(l => l.platform === fastestPlatform) || listings[0];

  const history = generateMockHistory(bestPrice || 100);
  const meta = PLATFORM_META[bestPlatform] || { color: '#6366f1' };

  return (
    <div style={{
      background: 'var(--bg-2, #161622)', border: '1px solid var(--border, #2a2a3a)',
      borderRadius: 16, overflow: 'hidden', marginBottom: 20,
      boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
    }}>
      {/* Card header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '14px 20px', borderBottom: '1px solid var(--border, #2a2a3a)',
        background: 'var(--bg-3, #1a1a2e)',
      }}>
        <img src={image} alt={productName}
          style={{ width: 52, height: 52, objectFit: 'contain', borderRadius: 10,
                   background: '#fff', padding: 4, flexShrink: 0 }}
          onError={e => { e.target.style.display = 'none'; }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text, #e2e2f0)',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {productName}
          </div>
          {brand && <div style={{ fontSize: 12, color: 'var(--text-muted, #888)', marginTop: 2 }}>by {brand}</div>}
          <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
            <Badge type="bestPrice" />
            {topRating && <Badge type="topRated" />}
            {fastestDelivery && <Badge type="fastestDelivery" />}
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#86efac' }}>
            ₹{bestPrice?.toLocaleString('en-IN') ?? '—'}
          </div>
          {bestPlatform && (
            <div style={{ fontSize: 12, color: 'var(--text-muted, #888)', marginTop: 2 }}>
              on <PlatformPill platform={bestPlatform} />
            </div>
          )}
        </div>
      </div>

      {/* Summary chips */}
      {(fastestDelivery || topRating) && (
        <div style={{
          display: 'flex', gap: 10, padding: '10px 20px',
          borderBottom: '1px solid var(--border, #2a2a3a)',
          background: '#0d0d1a', flexWrap: 'wrap',
        }}>
          {fastestDelivery && (
            <span style={{ fontSize: 12, color: '#fdba74' }}>
              ⚡ Fastest: <strong>{fastestDelivery}</strong> on {fastestPlatform}
            </span>
          )}
          {topRating && (
            <span style={{ fontSize: 12, color: '#a5b4fc' }}>
              ⭐ Best rated: <strong>{topRating}/5</strong> on {topRatedPlatform}
            </span>
          )}
          <span style={{ fontSize: 12, color: 'var(--text-muted, #888)', marginLeft: 'auto' }}>
            {listings.length} platform{listings.length !== 1 ? 's' : ''}
          </span>
        </div>
      )}

      {/* Listings table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#0d0d1a' }}>
              {['Platform', 'Price', 'Rating', 'Delivery', 'Action'].map(h => (
                <th key={h} style={{
                  padding: '8px 16px', textAlign: h === 'Price' ? 'right' : 'left',
                  color: 'var(--text-muted, #888)', fontWeight: 600, fontSize: 11,
                  textTransform: 'uppercase', letterSpacing: '0.05em',
                  borderBottom: '1px solid var(--border, #2a2a3a)',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {listings.map((l, idx) => {
              const isSelected = hoveredRow === idx;
              const isCheapest = l.platform === bestPlatform;
              const isFastest  = l.platform === fastestPlatform;
              const isTopRated = l.platform === topRatedPlatform;
              const pmeta = PLATFORM_META[l.platform] || { color: '#888', emoji: '🔗' };
              return (
                <tr key={`${l.platform}-${idx}`}
                  onMouseEnter={() => setHoveredRow(idx)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{
                    background: isSelected ? '#1e1e35' : 'transparent',
                    borderBottom: '1px solid var(--border, #2a2a3a)',
                    transition: 'background 0.15s',
                  }}>
                  <td style={{ padding: '10px 16px' }}>
                    <span style={{ color: pmeta.color, fontWeight: 600 }}>
                      {pmeta.emoji} {l.platform}
                    </span>
                    <div style={{ display: 'flex', gap: 4, marginTop: 4, flexWrap: 'wrap' }}>
                      {isCheapest && <Badge type="bestPrice" />}
                      {isFastest  && <Badge type="fastestDelivery" />}
                      {isTopRated && <Badge type="topRated" />}
                    </div>
                  </td>
                  <td style={{ padding: '10px 16px', textAlign: 'right' }}>
                    <span style={{
                      fontWeight: 700, fontSize: 15,
                      color: isCheapest ? '#86efac' : 'var(--text, #e2e2f0)',
                    }}>
                      ₹{l.price?.toLocaleString('en-IN') ?? '—'}
                    </span>
                    {isCheapest && bestPrice && listings.length > 1 && (() => {
                      const maxPrice = Math.max(...listings.map(x => x.price));
                      if (maxPrice > bestPrice) {
                        const pct = Math.round(((maxPrice - bestPrice) / maxPrice) * 100);
                        return <div style={{ fontSize: 10, color: '#86efac' }}>Save {pct}% vs max</div>;
                      }
                      return null;
                    })()}
                  </td>
                  <td style={{ padding: '10px 16px' }}>
                    {l.rating ? (
                      <span style={{ color: '#fbbf24' }}>{'★'.repeat(Math.round(l.rating))}{'☆'.repeat(5 - Math.round(l.rating))}</span>
                    ) : '—'}
                    {l.rating && <span style={{ color: 'var(--text-muted, #888)', fontSize: 11, marginLeft: 4 }}>{l.rating}</span>}
                  </td>
                  <td style={{ padding: '10px 16px', color: 'var(--text-muted, #888)' }}>
                    {l.delivery_time || '—'}
                  </td>
                  <td style={{ padding: '10px 16px' }}>
                    <a href={l.product_url} target="_blank" rel="noopener noreferrer"
                      style={{
                        padding: '5px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                        background: pmeta.color + '22', color: pmeta.color,
                        border: `1px solid ${pmeta.color}55`, textDecoration: 'none',
                        whiteSpace: 'nowrap',
                      }}>
                      Buy →
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Price history sparkline */}
      <div style={{
        padding: '10px 20px', borderTop: '1px solid var(--border, #2a2a3a)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button onClick={() => setShowHistory(h => !h)}
          style={{
            background: 'transparent', border: '1px solid var(--border, #2a2a3a)',
            borderRadius: 8, padding: '4px 10px', fontSize: 12,
            color: 'var(--text-muted, #888)', cursor: 'pointer',
          }}>
          {showHistory ? '▲ Hide' : '📈 Price trend (7d)'}
        </button>
        {showHistory && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Sparkline history={history} color={meta.color} />
            <div style={{ fontSize: 11, color: 'var(--text-muted, #888)' }}>
              <div>Low: ₹{Math.min(...history.map(h => h.price))}</div>
              <div>High: ₹{Math.max(...history.map(h => h.price))}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Sort / filter bar ────────────────────────────────────────────────────────
const SORT_OPTIONS = [
  { value: 'platforms', label: '# Platforms' },
  { value: 'bestPrice_asc', label: 'Price: Low → High' },
  { value: 'bestPrice_desc', label: 'Price: High → Low' },
  { value: 'topRating', label: 'Best Rated' },
];

// ─── Mode selector ────────────────────────────────────────────────────────────
const MODES = [
  { value: 'all',       label: '🌐 All Platforms',  desc: '15 platforms' },
  { value: 'grocery',   label: '🛒 Grocery Mode',   desc: 'Blinkit, BigBasket + more' },
  { value: 'ecommerce', label: '🛍️ E-Commerce Mode', desc: 'Amazon, Flipkart + 11 more' },
];

// ─── Auto-detect mode from query keywords ─────────────────────────────────────
const GROCERY_KEYWORDS = [
  'milk','butter','bread','egg','eggs','rice','atta','flour','oil','ghee','tea',
  'coffee','sugar','salt','spice','masala','dal','lentil','noodle','noodles',
  'pasta','biscuit','cookie','chips','snack','juice','water','cereal','oats',
  'yogurt','curd','paneer','cheese','chocolate','jam','sauce','ketchup','soap',
  'shampoo','detergent','toothpaste','diapers','pampers','baby','sanitizer',
  'maggi','haldirams','amul','nestle','tata','britannia','parle','blinkit',
  'zepto','jiomart','grocery','vegetables','fruits','fresh',
];
const ECOMMERCE_KEYWORDS = [
  'phone','mobile','smartphone','laptop','tablet','headphone','earphone','earbud',
  'speaker','television','tv','monitor','camera','watch','smartwatch','kindle',
  'kindle','iphone','samsung','oneplus','redmi','realme','oppo','vivo','apple',
  'macbook','ipad','airpods','sony','lg','boat','mi','xiaomi','lenovo','hp','dell',
  'asus','acer','shirt','jeans','shoes','sneakers','kurta','dress','saree','jacket',
  'kurti','leggings','shorts','top','tshirt','hoodie','nike','adidas','puma','reebok',
  'levis','zara','hrx','fashion','clothing','footwear','accessories','bag','wallet',
  'toy','game','gaming','furniture','sofa','chair','table','mattress',
];

function autoDetectMode(q) {
  const lower = q.toLowerCase();
  const tokens = lower.split(/\s+/);
  const groceryScore   = tokens.filter(t => GROCERY_KEYWORDS.some(k => t.includes(k))).length;
  const ecommerceScore = tokens.filter(t => ECOMMERCE_KEYWORDS.some(k => t.includes(k))).length;
  if (groceryScore > ecommerceScore) return 'grocery';
  if (ecommerceScore > groceryScore) return 'ecommerce';
  return null; // ambiguous — don't override user choice
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function ComparePage() {
  const [query, setQuery]         = useState('');
  const [mode, setMode]           = useState('all');
  const [results, setResults]     = useState([]);
  const [meta, setMeta]           = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [sort, setSort]           = useState('platforms');
  const [filterPlatform, setFP]   = useState('');
  const [hasSearched, setSearched]= useState(false);
  const inputRef = useRef(null);

  const doSearch = useCallback(async (q = query, m = mode) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const res = await compareProducts(trimmed, m);
      setResults(res.data.results || []);
      setMeta(res.data.meta || null);
    } catch (err) {
      setError('Search failed. Is the server running on port 5000?');
      setResults([]);
      setMeta(null);
    } finally {
      setLoading(false);
    }
  }, [query, mode]);

  const onKey = (e) => { if (e.key === 'Enter') doSearch(); };

  // Apply sort + filter
  const displayed = [...results]
    .filter(g => !filterPlatform || g.listings.some(l => l.platform === filterPlatform))
    .sort((a, b) => {
      if (sort === 'platforms')       return b.listings.length - a.listings.length;
      if (sort === 'bestPrice_asc')   return (a.bestPrice ?? Infinity) - (b.bestPrice ?? Infinity);
      if (sort === 'bestPrice_desc')  return (b.bestPrice ?? 0) - (a.bestPrice ?? 0);
      if (sort === 'topRating')       return (b.topRating ?? 0) - (a.topRating ?? 0);
      return 0;
    });

  // Available platforms from results
  const availablePlatforms = [...new Set(results.flatMap(g => g.listings.map(l => l.platform)))].sort();

  return (
    <div className="page-pad">
      {/* ── Mode selector ───────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 18, flexWrap: 'wrap' }}>
        {MODES.map(m => (
          <button key={m.value} onClick={() => { setMode(m.value); if (hasSearched) doSearch(query, m.value); }}
            style={{
              padding: '8px 16px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer',
              border: mode === m.value ? '2px solid #6366f1' : '1px solid var(--border, #2a2a3a)',
              background: mode === m.value ? '#1e1b4b' : 'var(--bg-2, #161622)',
              color: mode === m.value ? '#a5b4fc' : 'var(--text-muted, #888)',
              transition: 'all 0.15s',
            }}>
            {m.label}
            <span style={{ display: 'block', fontSize: 10, fontWeight: 400, opacity: 0.7 }}>{m.desc}</span>
          </button>
        ))}
      </div>

      {/* ── Search bar ───────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'center' }}>
        <input
          ref={inputRef}
          value={query}
          onChange={e => { setQuery(e.target.value); const d = autoDetectMode(e.target.value); if (d) setMode(d); }}
          onKeyDown={onKey}
          placeholder='Search any product, e.g. "milk", "iPhone 15", "Nike Air Max"…'
          style={{
            flex: 1, padding: '12px 16px', borderRadius: 12, fontSize: 14,
            background: 'var(--bg-2, #161622)', border: '1px solid var(--border, #2a2a3a)',
            color: 'var(--text, #e2e2f0)', outline: 'none',
          }}
        />
        <button onClick={() => doSearch()}
          style={{
            padding: '12px 24px', borderRadius: 12, fontSize: 14, fontWeight: 700,
            background: '#4f46e5', color: '#fff', border: 'none', cursor: 'pointer',
            opacity: loading ? 0.6 : 1,
          }}
          disabled={loading}>
          {loading ? '⏳' : '🔍 Compare'}
        </button>
      </div>

      {/* ── Quick searches ────────────────────────────────────────────────── */}
      {!hasSearched && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted, #888)', marginBottom: 8 }}>💡 Try these:</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['milk', 'butter', 'maggi', 'iPhone 15', 'Nike Air Max', 'Sony headphones', 'pampers', 'colgate', 'rice'].map(s => (
              <button key={s} onClick={() => { setQuery(s); doSearch(s); }}
                style={{
                  padding: '5px 12px', borderRadius: 20, fontSize: 12, cursor: 'pointer',
                  background: 'var(--bg-2, #161622)', border: '1px solid var(--border, #2a2a3a)',
                  color: 'var(--text-muted, #888)',
                }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Error ────────────────────────────────────────────────────────── */}
      {error && (
        <div style={{ padding: 16, borderRadius: 12, background: '#1a0008',
          border: '1px solid #991b1b', color: '#fca5a5', marginBottom: 16, fontSize: 14 }}>
          ⚠️ {error}
        </div>
      )}

      {/* ── Loading skeleton ─────────────────────────────────────────────── */}
      {loading && (
        <div>
          {[1,2,3].map(i => (
            <div key={i} style={{
              background: 'var(--bg-2, #161622)', border: '1px solid var(--border, #2a2a3a)',
              borderRadius: 16, padding: 20, marginBottom: 20,
            }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div style={{ width: 52, height: 52, borderRadius: 10, background: '#2a2a3a', animation: 'pulse 1.5s infinite' }} />
                <div style={{ flex: 1 }}>
                  <div className="skeleton" style={{ height: 16, width: '60%', marginBottom: 8 }} />
                  <div className="skeleton" style={{ height: 12, width: '30%' }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Results ──────────────────────────────────────────────────────── */}
      {!loading && hasSearched && (
        <>
          {/* Meta bar */}
          {meta && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 16, padding: '10px 16px',
              background: 'var(--bg-2, #161622)', borderRadius: 12,
              border: '1px solid var(--border, #2a2a3a)', marginBottom: 16,
              fontSize: 13, flexWrap: 'wrap', gap: 10,
            }}>
              <span style={{ color: 'var(--text-muted, #888)' }}>
                🔍 <strong style={{ color: 'var(--text, #e2e2f0)' }}>"{meta.query}"</strong>
              </span>
              <span style={{ color: '#86efac' }}>✓ {meta.groups_found} product{meta.groups_found !== 1 ? 's' : ''} found</span>
              <span style={{ color: 'var(--text-muted, #888)' }}>{meta.total_listings} listings across {meta.platforms} platforms</span>
              <span style={{ color: 'var(--text-muted, #888)', marginLeft: 'auto' }}>{meta.elapsed_ms}ms</span>
            </div>
          )}

          {/* Sort + filter toolbar */}
          {results.length > 1 && (
            <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
              <select value={sort} onChange={e => setSort(e.target.value)}
                style={{ padding: '7px 12px', borderRadius: 8, fontSize: 13,
                  background: 'var(--bg-2, #161622)', border: '1px solid var(--border, #2a2a3a)',
                  color: 'var(--text, #e2e2f0)', cursor: 'pointer' }}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              {availablePlatforms.length > 1 && (
                <select value={filterPlatform} onChange={e => setFP(e.target.value)}
                  style={{ padding: '7px 12px', borderRadius: 8, fontSize: 13,
                    background: 'var(--bg-2, #161622)', border: '1px solid var(--border, #2a2a3a)',
                    color: 'var(--text, #e2e2f0)', cursor: 'pointer' }}>
                  <option value="">All Platforms</option>
                  {availablePlatforms.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              )}
              {filterPlatform && (
                <button onClick={() => setFP('')}
                  style={{ padding: '7px 12px', borderRadius: 8, fontSize: 12,
                    background: 'transparent', border: '1px solid #6366f155', color: '#a5b4fc', cursor: 'pointer' }}>
                  ✕ Clear filter
                </button>
              )}
            </div>
          )}

          {/* Cards */}
          {displayed.length > 0 ? (
            displayed.map((group, i) => <ProductGroupCard key={i} group={group} />)
          ) : (
            <div style={{
              textAlign: 'center', padding: 48,
              color: 'var(--text-muted, #888)', fontSize: 14,
            }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
              <strong>No products found for "{query}"</strong>
              <div style={{ marginTop: 8, fontSize: 13 }}>
                Try a broader term like the brand name or category.
              </div>
            </div>
          )}
        </>
      )}

      {/* ── Welcome (pre-search) ─────────────────────────────────────────── */}
      {!hasSearched && !loading && (
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12, marginTop: 8,
        }}>
          {Object.entries(PLATFORM_META).map(([name, meta]) => (
            <div key={name} style={{
              background: 'var(--bg-2, #161622)', border: `1px solid ${meta.color}33`,
              borderRadius: 12, padding: '12px 16px',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 20 }}>{meta.emoji}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: meta.color }}>{name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
