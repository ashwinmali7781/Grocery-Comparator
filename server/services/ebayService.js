/**
 * ebayService.js  —  v3
 * Real API service for eBay.
 *
 * Uses RapidAPI endpoint when RAPIDAPI_KEY is set.
 * Falls back to mock data (platformProducts.js) if key is missing or request fails.
 *
 * RapidAPI host: ebay-search-results.p.rapidapi.com
 */

const axios = require('axios');
const { buildPlatformProducts } = require('../data/platformProducts');
const { normaliseProduct, dropInvalid } = require('../utils/normalise');

const RAPIDAPI_KEY  = process.env.RAPIDAPI_KEY  || '';
const REQUEST_TIMEOUT = parseInt(process.env.SERVICE_TIMEOUT_MS || '7000', 10);

async function fetchEbayProducts(query) {
  if (!RAPIDAPI_KEY) {
    console.warn('[eBay] No RAPIDAPI_KEY — using mock data');
    return buildPlatformProducts('eBay', query);
  }

  try {
    const { data } = await axios.get('https://ebay-search-results.p.rapidapi.com/search', {
      params: { q: query, page: 1, limit: 10 },
      headers: {
        'X-RapidAPI-Key':  RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'ebay-search-results.p.rapidapi.com',
      },
      timeout: REQUEST_TIMEOUT,
    });

    const rawList = data.products ?? data.results ?? data.items ?? data.data ?? [];
    const normalised = rawList.map(r => normaliseProduct(r, 'eBay'));
    const valid = dropInvalid(normalised);

    if (valid.length === 0) {
      console.warn('[eBay] API returned 0 valid products — falling back to mock');
      return buildPlatformProducts('eBay', query);
    }

    return valid;
  } catch (err) {
    console.error('[eBay] API error:', err.message, '— falling back to mock');
    return buildPlatformProducts('eBay', query);
  }
}

module.exports = { fetchEbayProducts };
