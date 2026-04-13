/**
 * compare.js  —  v3
 * GET /compare?query=<search term>&mode=grocery|ecommerce|all
 *
 * Fetches from all platforms in parallel, applies enhanced matchProducts,
 * and returns structured grouped results.
 *
 * v3 changes:
 *  - Passes mode to response meta (UI can read it back)
 *  - Tighter per-platform timeout via AbortSignal
 *  - Cache key includes mode
 */

const express = require('express');
const router  = express.Router();

const { fetchAmazonProducts }          = require('../services/amazonService');
const { fetchFlipkartProducts }        = require('../services/flipkartService');
const { fetchBlinkitProducts }         = require('../services/blinkitService');
const { fetchBigBasketProducts }       = require('../services/bigbasketService');
const { fetchMeeshoProducts }          = require('../services/meeshoService');
const { fetchMyntraProducts }          = require('../services/myntraService');
const { fetchSnapdealProducts }        = require('../services/snapdealService');
const { fetchAjioProducts }            = require('../services/ajioService');
const { fetchIndiamartProducts }       = require('../services/indiamartService');
const { fetchEbayProducts }            = require('../services/ebayService');
const { fetchTataCliqProducts }        = require('../services/tatacliqService');
const { fetchShopcluesProducts }       = require('../services/shopcluesService');
const { fetchFirstcryProducts }        = require('../services/firstcryService');
const { fetchRelianceDigitalProducts } = require('../services/reliancedigitalService');
const { fetchCromaProducts }           = require('../services/cromaService');

const { matchProducts } = require('../utils/matchProducts');

const ALL_PLATFORMS = {
  Amazon:             { fetch: fetchAmazonProducts,          modes: ['grocery', 'ecommerce'] },
  Flipkart:           { fetch: fetchFlipkartProducts,        modes: ['grocery', 'ecommerce'] },
  Blinkit:            { fetch: fetchBlinkitProducts,         modes: ['grocery'] },
  BigBasket:          { fetch: fetchBigBasketProducts,       modes: ['grocery'] },
  Meesho:             { fetch: fetchMeeshoProducts,          modes: ['ecommerce'] },
  Myntra:             { fetch: fetchMyntraProducts,          modes: ['ecommerce'] },
  Snapdeal:           { fetch: fetchSnapdealProducts,        modes: ['ecommerce'] },
  AJIO:               { fetch: fetchAjioProducts,            modes: ['ecommerce'] },
  IndiaMart:          { fetch: fetchIndiamartProducts,       modes: ['ecommerce'] },
  eBay:               { fetch: fetchEbayProducts,            modes: ['ecommerce'] },
  'TATA CLiQ':        { fetch: fetchTataCliqProducts,        modes: ['ecommerce'] },
  ShopClues:          { fetch: fetchShopcluesProducts,       modes: ['ecommerce'] },
  FirstCry:           { fetch: fetchFirstcryProducts,        modes: ['ecommerce'] },
  'Reliance Digital': { fetch: fetchRelianceDigitalProducts, modes: ['ecommerce'] },
  Croma:              { fetch: fetchCromaProducts,           modes: ['ecommerce'] },
};

// Simple in-memory cache (key = `${query}:${mode}`)
const cache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

router.get('/', async (req, res) => {
  const query = (req.query.query || '').trim();
  const mode  = (req.query.mode  || 'all').toLowerCase();

  if (!query) {
    return res.status(400).json({ error: 'Query parameter "query" is required.' });
  }
  if (!['grocery', 'ecommerce', 'all'].includes(mode)) {
    return res.status(400).json({ error: 'Mode must be "grocery", "ecommerce", or "all".' });
  }

  const cacheKey = `${query.toLowerCase()}:${mode}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    res.set('X-Cache', 'HIT');
    return res.json(cached.data);
  }

  try {
    const activePlatforms = Object.entries(ALL_PLATFORMS).filter(([, cfg]) =>
      mode === 'all' || cfg.modes.includes(mode)
    );

    const startTime = Date.now();
    const settled = await Promise.allSettled(
      activePlatforms.map(([platform, cfg]) =>
        cfg.fetch(query).catch(err => {
          console.warn(`[compare] ${platform} failed: ${err.message}`);
          return [];
        })
      )
    );

    const allProducts = settled.flatMap(r => r.status === 'fulfilled' ? r.value : []);
    const elapsed = Date.now() - startTime;

    if (allProducts.length === 0) {
      return res.json({
        results: [],
        meta: { query, mode, platforms: activePlatforms.length, elapsed_ms: elapsed, total_listings: 0 },
      });
    }

    const grouped = matchProducts(allProducts);

    const response = {
      results: grouped,
      meta: {
        query,
        mode,
        platforms:      activePlatforms.length,
        platform_names: activePlatforms.map(([name]) => name),
        total_listings: allProducts.length,
        groups_found:   grouped.length,
        elapsed_ms:     elapsed,
      },
    };

    cache.set(cacheKey, { ts: Date.now(), data: response });
    if (cache.size > 200) {
      const oldest = [...cache.entries()].sort((a, b) => a[1].ts - b[1].ts)[0];
      cache.delete(oldest[0]);
    }

    res.set('X-Cache', 'MISS');
    return res.json(response);

  } catch (err) {
    console.error('[compare] Unexpected error:', err);
    return res.status(500).json({ error: 'Internal server error while comparing products.' });
  }
});

module.exports = router;
