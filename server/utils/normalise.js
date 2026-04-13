/**
 * normalise.js  —  v3
 * Unified data model for all platform service responses.
 *
 * Every service calls normaliseProduct(rawApiResponse, platformName)
 * before returning, guaranteeing a stable schema regardless of source.
 *
 * DROP rules: products where name === '' or price === 0 after normalisation
 * should be filtered out by the caller — they are incomplete listings.
 */

/**
 * Normalise a raw product object from any platform API into a stable shape.
 *
 * @param {Object} raw      - Raw API response object (varies by platform)
 * @param {string} platform - Platform display name e.g. 'Amazon', 'BigBasket'
 * @returns {NormalisedProduct}
 */
function normaliseProduct(raw, platform) {
  // Price: try multiple common field names, parse to float
  const rawPrice =
    raw.price          ??
    raw.selling_price  ??
    raw.sale_price     ??
    raw.offer_price    ??
    raw.discounted_price ??
    raw.mrp            ??
    0;
  const price = parseFloat(String(rawPrice).replace(/[^\d.]/g, '')) || 0;

  // Rating: clamp to 0-5
  const rawRating =
    raw.rating      ??
    raw.avg_rating  ??
    raw.star_rating ??
    raw.ratings     ??
    0;
  const rating = Math.min(5, Math.max(0, parseFloat(rawRating) || 0));

  // Delivery time: normalise common patterns
  const rawDelivery =
    raw.delivery_time ??
    raw.eta           ??
    raw.delivery_eta  ??
    raw.shipping_time ??
    '';
  const delivery_time = normaliseDelivery(String(rawDelivery));

  return {
    platform,
    name:          String(raw.name ?? raw.title ?? raw.product_name ?? '').trim(),
    brand:         String(raw.brand ?? raw.brand_name ?? raw.manufacturer ?? '').trim(),
    price:         isFinite(price) && price > 0 ? Math.round(price * 100) / 100 : 0,
    original_price: parseFloat(String(raw.mrp ?? raw.original_price ?? rawPrice).replace(/[^\d.]/g, '')) || 0,
    rating,
    review_count:  parseInt(raw.review_count ?? raw.ratings_count ?? raw.num_reviews ?? 0, 10) || 0,
    delivery_time,
    product_url:   String(raw.url ?? raw.product_url ?? raw.link ?? raw.pdp_url ?? '').trim(),
    image:         String(raw.image ?? raw.thumbnail ?? raw.img ?? raw.image_url ?? '').trim(),
    in_stock:      raw.in_stock ?? raw.available ?? raw.is_available ?? (price > 0),
    category:      String(raw.category ?? raw.sub_category ?? '').toLowerCase().trim(),
  };
}

/**
 * Normalise delivery time strings to a consistent human-readable format.
 * Input examples: "2 days", "10-30 min", "Tomorrow", "Express 1hr", ""
 */
function normaliseDelivery(raw) {
  if (!raw) return '';
  const s = raw.toLowerCase().trim();
  if (!s) return '';

  // Already clean patterns — return as-is (cleaned)
  if (/^\d+\s*min(ute)?s?$/.test(s))  return raw.trim();
  if (/^\d+-\d+\s*min/.test(s))        return raw.trim();
  if (/^\d+\s*hr/.test(s))             return raw.trim();
  if (/^\d+\s*day/.test(s))            return raw.trim();
  if (/^\d+-\d+\s*day/.test(s))        return raw.trim();

  // Common literal values
  if (s === 'today' || s.includes('same day')) return 'Today';
  if (s === 'tomorrow')                          return 'Tomorrow';
  if (s.includes('express'))                     return 'Express';
  if (s.includes('instant') || s.includes('now')) return '10-30 min';

  // Fallthrough — return original trimmed
  return raw.trim();
}

/**
 * Filter helper: drop products that are missing critical fields after normalisation.
 * Use after mapping a raw API array through normaliseProduct().
 *
 * @param {NormalisedProduct[]} products
 * @returns {NormalisedProduct[]}
 */
function dropInvalid(products) {
  return products.filter(p => p.name.length > 0 && p.price > 0);
}

module.exports = { normaliseProduct, dropInvalid, normaliseDelivery };

/**
 * @typedef {Object} NormalisedProduct
 * @property {string}  platform        - Source platform name
 * @property {string}  name            - Product display name
 * @property {string}  brand           - Brand / manufacturer
 * @property {number}  price           - Selling price (INR)
 * @property {number}  original_price  - MRP / original price (INR)
 * @property {number}  rating          - Average rating (0-5)
 * @property {number}  review_count    - Number of reviews
 * @property {string}  delivery_time   - Human-readable delivery estimate
 * @property {string}  product_url     - Deep link to product page
 * @property {string}  image           - Product image URL
 * @property {boolean} in_stock        - Availability flag
 * @property {string}  category        - Product category (lowercase)
 */
