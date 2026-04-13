/**
 * bigbasketService.js  —  v3
 * Real API service for BigBasket.
 *
 * Uses RapidAPI endpoint when RAPIDAPI_KEY is set.
 * Falls back to mock data (platformProducts.js) if key is missing or request fails.
 *
 * RapidAPI host: bigbasket-product.p.rapidapi.com
 */

const axios = require('axios');
const { buildPlatformProducts } = require('../data/platformProducts');
const { normaliseProduct, dropInvalid } = require('../utils/normalise');

const RAPIDAPI_KEY  = process.env.RAPIDAPI_KEY  || '';
const REQUEST_TIMEOUT = parseInt(process.env.SERVICE_TIMEOUT_MS || '7000', 10);

async function fetchBigBasketProducts(query) {
  if (!RAPIDAPI_KEY) {
    console.warn('[BigBasket] No RAPIDAPI_KEY — using mock data');
    return buildPlatformProducts('BigBasket', query);
  }

  try {
    const { data } = await axios.get('https://bigbasket-product.p.rapidapi.com/search', {
      params: { q: query, page: 1, limit: 10 },
      headers: {
        'X-RapidAPI-Key':  RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'bigbasket-product.p.rapidapi.com',
      },
      timeout: REQUEST_TIMEOUT,
    });

    const rawList = data.products ?? data.results ?? data.items ?? data.data ?? [];
    const normalised = rawList.map(r => normaliseProduct(r, 'BigBasket'));
    const valid = dropInvalid(normalised);

    if (valid.length === 0) {
      console.warn('[BigBasket] API returned 0 valid products — falling back to mock');
      return buildPlatformProducts('BigBasket', query);
    }

    return valid;
  } catch (err) {
    console.error('[BigBasket] API error:', err.message, '— falling back to mock');
    return buildPlatformProducts('BigBasket', query);
  }
}

module.exports = { fetchBigBasketProducts };
