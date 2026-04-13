/**
 * tatacliqService.js  —  v3
 * Real API service for TATA CLiQ.
 *
 * Uses RapidAPI endpoint when RAPIDAPI_KEY is set.
 * Falls back to mock data (platformProducts.js) if key is missing or request fails.
 *
 * RapidAPI host: tata-cliq-api.p.rapidapi.com
 */

const axios = require('axios');
const { buildPlatformProducts } = require('../data/platformProducts');
const { normaliseProduct, dropInvalid } = require('../utils/normalise');

const RAPIDAPI_KEY  = process.env.RAPIDAPI_KEY  || '';
const REQUEST_TIMEOUT = parseInt(process.env.SERVICE_TIMEOUT_MS || '7000', 10);

async function fetchTataCliqProducts(query) {
  if (!RAPIDAPI_KEY) {
    console.warn('[TATA CLiQ] No RAPIDAPI_KEY — using mock data');
    return buildPlatformProducts('TATA CLiQ', query);
  }

  try {
    const { data } = await axios.get('https://tata-cliq-api.p.rapidapi.com/search', {
      params: { q: query, page: 1, limit: 10 },
      headers: {
        'X-RapidAPI-Key':  RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'tata-cliq-api.p.rapidapi.com',
      },
      timeout: REQUEST_TIMEOUT,
    });

    const rawList = data.products ?? data.results ?? data.items ?? data.data ?? [];
    const normalised = rawList.map(r => normaliseProduct(r, 'TATA CLiQ'));
    const valid = dropInvalid(normalised);

    if (valid.length === 0) {
      console.warn('[TATA CLiQ] API returned 0 valid products — falling back to mock');
      return buildPlatformProducts('TATA CLiQ', query);
    }

    return valid;
  } catch (err) {
    console.error('[TATA CLiQ] API error:', err.message, '— falling back to mock');
    return buildPlatformProducts('TATA CLiQ', query);
  }
}

module.exports = { fetchTataCliqProducts };
