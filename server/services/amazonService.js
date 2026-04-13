/**
 * amazonService.js  —  v3
 * Real API service for Amazon.
 *
 * Uses RapidAPI endpoint when RAPIDAPI_KEY is set.
 * Falls back to mock data (platformProducts.js) if key is missing or request fails.
 *
 * RapidAPI host: amazon-products5.p.rapidapi.com
 */

const axios = require('axios');
const { buildPlatformProducts } = require('../data/platformProducts');
const { normaliseProduct, dropInvalid } = require('../utils/normalise');

const RAPIDAPI_KEY  = process.env.RAPIDAPI_KEY  || '';
const REQUEST_TIMEOUT = parseInt(process.env.SERVICE_TIMEOUT_MS || '7000', 10);

async function fetchAmazonProducts(query) {
  if (!RAPIDAPI_KEY) {
    console.warn('[Amazon] No RAPIDAPI_KEY — using mock data');
    return buildPlatformProducts('Amazon', query);
  }

  try {
    const { data } = await axios.get('https://amazon-products5.p.rapidapi.com/search', {
      params: { q: query, page: 1, limit: 10 },
      headers: {
        'X-RapidAPI-Key':  RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'amazon-products5.p.rapidapi.com',
      },
      timeout: REQUEST_TIMEOUT,
    });

    const rawList = data.products ?? data.results ?? data.items ?? data.data ?? [];
    const normalised = rawList.map(r => normaliseProduct(r, 'Amazon'));
    const valid = dropInvalid(normalised);

    if (valid.length === 0) {
      console.warn('[Amazon] API returned 0 valid products — falling back to mock');
      return buildPlatformProducts('Amazon', query);
    }

    return valid;
  } catch (err) {
    console.error('[Amazon] API error:', err.message, '— falling back to mock');
    return buildPlatformProducts('Amazon', query);
  }
}

module.exports = { fetchAmazonProducts };
