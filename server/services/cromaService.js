/**
 * cromaService.js  —  v3
 * Real API service for Croma.
 *
 * Uses RapidAPI endpoint when RAPIDAPI_KEY is set.
 * Falls back to mock data (platformProducts.js) if key is missing or request fails.
 *
 * RapidAPI host: croma-api.p.rapidapi.com
 */

const axios = require('axios');
const { buildPlatformProducts } = require('../data/platformProducts');
const { normaliseProduct, dropInvalid } = require('../utils/normalise');

const RAPIDAPI_KEY  = process.env.RAPIDAPI_KEY  || '';
const REQUEST_TIMEOUT = parseInt(process.env.SERVICE_TIMEOUT_MS || '7000', 10);

async function fetchCromaProducts(query) {
  if (!RAPIDAPI_KEY) {
    console.warn('[Croma] No RAPIDAPI_KEY — using mock data');
    return buildPlatformProducts('Croma', query);
  }

  try {
    const { data } = await axios.get('https://croma-api.p.rapidapi.com/search', {
      params: { q: query, page: 1, limit: 10 },
      headers: {
        'X-RapidAPI-Key':  RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'croma-api.p.rapidapi.com',
      },
      timeout: REQUEST_TIMEOUT,
    });

    const rawList = data.products ?? data.results ?? data.items ?? data.data ?? [];
    const normalised = rawList.map(r => normaliseProduct(r, 'Croma'));
    const valid = dropInvalid(normalised);

    if (valid.length === 0) {
      console.warn('[Croma] API returned 0 valid products — falling back to mock');
      return buildPlatformProducts('Croma', query);
    }

    return valid;
  } catch (err) {
    console.error('[Croma] API error:', err.message, '— falling back to mock');
    return buildPlatformProducts('Croma', query);
  }
}

module.exports = { fetchCromaProducts };
