/**
 * blinkitService.js  —  v3
 * Real API service for Blinkit.
 *
 * Uses RapidAPI endpoint when RAPIDAPI_KEY is set.
 * Falls back to mock data (platformProducts.js) if key is missing or request fails.
 *
 * RapidAPI host: blinkit-product.p.rapidapi.com
 */

const axios = require('axios');
const { buildPlatformProducts } = require('../data/platformProducts');
const { normaliseProduct, dropInvalid } = require('../utils/normalise');

const RAPIDAPI_KEY  = process.env.RAPIDAPI_KEY  || '';
const REQUEST_TIMEOUT = parseInt(process.env.SERVICE_TIMEOUT_MS || '7000', 10);

async function fetchBlinkitProducts(query) {
  if (!RAPIDAPI_KEY) {
    console.warn('[Blinkit] No RAPIDAPI_KEY — using mock data');
    return buildPlatformProducts('Blinkit', query);
  }

  try {
    const { data } = await axios.get('https://blinkit-product.p.rapidapi.com/search', {
      params: { q: query, page: 1, limit: 10 },
      headers: {
        'X-RapidAPI-Key':  RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'blinkit-product.p.rapidapi.com',
      },
      timeout: REQUEST_TIMEOUT,
    });

    const rawList = data.products ?? data.results ?? data.items ?? data.data ?? [];
    const normalised = rawList.map(r => normaliseProduct(r, 'Blinkit'));
    const valid = dropInvalid(normalised);

    if (valid.length === 0) {
      console.warn('[Blinkit] API returned 0 valid products — falling back to mock');
      return buildPlatformProducts('Blinkit', query);
    }

    return valid;
  } catch (err) {
    console.error('[Blinkit] API error:', err.message, '— falling back to mock');
    return buildPlatformProducts('Blinkit', query);
  }
}

module.exports = { fetchBlinkitProducts };
