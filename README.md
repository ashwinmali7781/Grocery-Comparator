# 🛒 GrocerIQ v3 — Smart Price Comparator

A full-stack web app to compare product prices across 15 major Indian platforms — with **real API integration**, improved product matching, a unified data model, and smart mode auto-detection.

---

## 🆕 What Changed in v3

| Gap | Fix |
|-----|-----|
| ⚠️ Static mock data | All 15 services now call real RapidAPI endpoints with mock fallback |
| ⚠️ Weak product matching | All-member cluster comparison + brand-mismatch penalty |
| ⚠️ No unified data model | New `server/utils/normalise.js` — every service normalises through it |
| ⚠️ Mode not reaching UI | Already wired in v2; v3 adds **auto-detect mode** from search keywords |

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm run install:all
```

### 2. Set up your API key (optional — falls back to mock data without it)
```bash
cp .env.example .env
# Edit .env and paste your RapidAPI key
```

Get a free RapidAPI key at https://rapidapi.com — one key works across all platform endpoints.

### 3. Run both server and client
```bash
npm run dev
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Compare API**: http://localhost:5000/compare

---

## 📁 Project Structure

```
grocery-comparator-v3/
├── .env.example              # Copy to .env and add RAPIDAPI_KEY
├── package.json              # Root — runs both concurrently
│
├── server/
│   ├── index.js              # Express entry (loads dotenv)
│   ├── routes/
│   │   ├── api.js            # Dashboard / alerts / shopping list endpoints
│   │   └── compare.js        # v3: returns platform_names in meta
│   ├── services/             # v3: 15 real API services with mock fallback
│   │   ├── amazonService.js
│   │   ├── bigbasketService.js
│   │   ├── blinkitService.js
│   │   └── ... (12 more)
│   ├── utils/
│   │   ├── normalise.js      # NEW: unified data model for all platforms
│   │   ├── matchProducts.js  # v3: all-member compare + brand mismatch fix
│   │   └── serviceHelper.js  # Mock query helper (used by fallback)
│   └── data/
│       ├── platformProducts.js  # Mock catalogue (fallback when no API key)
│       └── mockData.js          # Dashboard mock data
│
└── client/src/
    ├── pages/
    │   └── ComparePage.js    # v3: auto-detects grocery vs ecommerce mode
    └── utils/
        └── api.js
```

---

## 🔌 How Real API Fetching Works

Each service file follows this pattern:

```
1. Check if RAPIDAPI_KEY is set in environment
2. If YES → call the real RapidAPI endpoint for that platform
3. Normalise raw response through normalise.js (unified schema)
4. Drop invalid listings (missing name or price)
5. If NO key / API error → fall back to platformProducts.js mock data
```

This means the app works out-of-the-box with mock data, and upgrades to real data the moment you add a key.

---

## 🧠 Product Matching (v3 Improvements)

### Fix 1 — All-member cluster comparison
```
v2: compare new product against cluster's repName only
v3: compare against ALL listings in the cluster → take max score
```
Prevents cluster drift where the representative name diverges from the cluster's actual products.

### Fix 2 — Brand mismatch penalty
```
"Amul Butter 500g" + "Britannia Butter 500g" → name similarity ~0.6 → were merged in v2
v3: detects brand mismatch (Amul ≠ Britannia) → forces separate clusters
```

### Fix 3 — Raised threshold
```
v2: MATCH_THRESHOLD = 0.52  (too permissive with real diverse data)
v3: MATCH_THRESHOLD = 0.58
```

---

## 🌐 API Reference

### Compare endpoint (main)
```
GET /compare?query=milk&mode=grocery
```
| Param | Values | Default |
|-------|--------|---------|
| query | any search term | required |
| mode  | `all` \| `grocery` \| `ecommerce` | `all` |

**Platform modes:**
- `grocery` → Amazon, Flipkart, Blinkit, BigBasket
- `ecommerce` → Amazon, Flipkart, Meesho, Myntra, Snapdeal, AJIO, IndiaMart, eBay, TATA CLiQ, ShopClues, FirstCry, Reliance Digital, Croma
- `all` → all 15 platforms

### Dashboard endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Mock product list |
| GET | `/api/stores` | Store list |
| GET | `/api/stats` | Dashboard stats |
| GET/POST | `/api/alerts` | Price alerts |
| GET/POST | `/api/shopping-list` | Shopping list |

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Recharts, Axios, Lucide |
| Backend | Express.js, Axios, dotenv, node-cron |
| Data | RapidAPI (real) + in-memory mock (fallback) |
| Matching | Custom Levenshtein + Jaccard + brand check |

---

## 🔑 Adding More Real APIs

To connect a new platform, replace the service body:

```js
// server/services/yourPlatformService.js
const { normaliseProduct, dropInvalid } = require('../utils/normalise');

async function fetchYourPlatformProducts(query) {
  const { data } = await axios.get('YOUR_API_ENDPOINT', {
    params: { q: query },
    headers: { 'X-RapidAPI-Key': process.env.RAPIDAPI_KEY, 'X-RapidAPI-Host': 'YOUR_HOST' },
    timeout: 7000,
  });
  return dropInvalid((data.products || []).map(r => normaliseProduct(r, 'YourPlatform')));
}
```

The normaliser handles all field-name variations automatically — just pass the raw response object.
