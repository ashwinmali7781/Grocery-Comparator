/**
 * matchProducts.js  —  v3 (Fixed Matching Engine)
 *
 * Fixes over v2:
 *  1. All-member comparison  — compare incoming product against every listing
 *     in a cluster (not just the repName), preventing cluster drift.
 *  2. Brand-mismatch penalty — products from clearly different brands are
 *     never merged even if their names score above threshold.
 *  3. Threshold raised       — 0.52 → 0.58 to reduce false positives.
 */

const MATCH_THRESHOLD = 0.58;

const STOP_WORDS = new Set([
  'a','an','the','and','or','for','of','with','by','in','on','at','to','is',
  'it','this','that','from','pack','combo','set','bundle','offer','new','best',
  'original','genuine','brand','quality','buy','shop','free','shipping',
  'delivery','india','indian',
]);

function normaliseUnits(str) {
  let s = str.toLowerCase();
  s = s.replace(/(\d+)\s*(?:millilitre?s?|milliliter?s?|ml)\b/gi, (_m, n) => {
    const l = Math.round(parseInt(n, 10) / 1000 * 100) / 100;
    return ` ${l}l `;
  });
  s = s.replace(/(\d+)\s*(?:litres?|liters?)\b/gi, (_m, n) => ` ${n}l `);
  s = s.replace(/(\d+)\s*(?:grams?|gm)\b/gi, (_m, n) => ` ${n}g `);
  s = s.replace(/(\d+)\s*g\b/gi, (_m, n) => {
    const v = parseInt(n, 10);
    return v >= 1000 ? ` ${v / 1000}kg ` : ` ${n}g `;
  });
  s = s.replace(/(\d+)\s*(?:kilograms?|kilos?|kg)\b/gi, (_m, n) => ` ${n}kg `);
  s = s.replace(/(\d+)\s*(?:pieces?|pcs?|count|ct)\b/gi, (_m, n) => ` ${n}pc `);
  return s;
}

function normalize(name) {
  let s = normaliseUnits(String(name));
  s = s.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  return s.split(' ').filter(t => t && !STOP_WORDS.has(t)).join(' ');
}

function tokenize(str) { return str.split(' ').filter(Boolean); }

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  let curr = new Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i-1] === b[j-1] ? 0 : 1;
      curr[j] = Math.min(curr[j-1]+1, prev[j]+1, prev[j-1]+cost);
    }
    [prev, curr] = [curr, prev];
  }
  return prev[b.length];
}

function levenshteinSimilarity(a, b) {
  if (!a && !b) return 1;
  if (!a || !b) return 0;
  return 1 - levenshtein(a, b) / Math.max(a.length, b.length);
}

function jaccardSimilarity(tA, tB) {
  const setA = new Set(tA), setB = new Set(tB);
  if (!setA.size && !setB.size) return 1;
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  setA.forEach(t => { if (setB.has(t)) inter++; });
  return inter / (setA.size + setB.size - inter);
}

function productSimilarity(nameA, nameB) {
  const nA = normalize(nameA), nB = normalize(nameB);
  const jaccard = jaccardSimilarity(tokenize(nA), tokenize(nB));
  const lev = levenshteinSimilarity(nA, nB);
  return 0.55 * jaccard + 0.45 * lev;
}

// FIX 1: Score against all cluster members, not just repName
function clusterScore(productName, cluster) {
  if (!cluster.listings.length) return 0;
  return Math.max(...cluster.listings.map(l => productSimilarity(productName, l.name)));
}

// FIX 2: Detect clearly different brands
function brandMismatch(brandA, brandB) {
  if (!brandA || !brandB) return false;
  const a = brandA.toLowerCase().replace(/[^a-z0-9]/g, '');
  const b = brandB.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (a === b) return false;
  return levenshteinSimilarity(a, b) < 0.8;
}

function pickCanonicalName(names) {
  return names.reduce((best, c) => c.length > best.length ? c : best);
}

function matchProducts(products) {
  if (!products || !products.length) return [];
  const clusters = [];

  for (const product of products) {
    let bestCluster = null, bestScore = 0;

    for (const cluster of clusters) {
      const score = clusterScore(product.name, cluster); // FIX 1
      if (score > bestScore) { bestScore = score; bestCluster = cluster; }
    }

    if (bestCluster && bestScore >= MATCH_THRESHOLD) {
      const clusterBrand = bestCluster.listings[0]?.brand || '';
      if (brandMismatch(product.brand, clusterBrand)) { // FIX 2
        clusters.push({ repName: product.name, listings: [product] });
      } else {
        bestCluster.listings.push(product);
        bestCluster.repName = pickCanonicalName([bestCluster.repName, product.name]);
      }
    } else {
      clusters.push({ repName: product.name, listings: [product] });
    }
  }

  return clusters
    .map(cluster => {
      const inStock = cluster.listings.filter(l => l.price > 0);
      const cheapest = inStock.length ? inStock.reduce((a, b) => a.price < b.price ? a : b) : null;
      const topRated = inStock.length ? inStock.reduce((a, b) => a.rating > b.rating ? a : b) : null;
      const fastest  = inStock.length ? inStock.reduce((a, b) => {
        const toMin = s => {
          const n = parseFloat(s || '');
          if (isNaN(n)) return Infinity;
          if (/min/i.test(s)) return n;
          if (/hr|hour/i.test(s)) return n * 60;
          if (/day/i.test(s)) return n * 1440;
          return n;
        };
        return toMin(a.delivery_time) <= toMin(b.delivery_time) ? a : b;
      }) : null;

      const prices = inStock.map(l => l.price);
      const maxPrice = prices.length ? Math.max(...prices) : 0;
      const savingsPct = cheapest && maxPrice > cheapest.price
        ? Math.round(((maxPrice - cheapest.price) / maxPrice) * 100)
        : 0;

      return {
        productName:      cluster.repName,
        image:            cluster.listings[0]?.image || '',
        brand:            cluster.listings[0]?.brand || '',
        bestPrice:        cheapest?.price ?? null,
        bestPlatform:     cheapest?.platform ?? null,
        fastestDelivery:  fastest?.delivery_time ?? null,
        fastestPlatform:  fastest?.platform ?? null,
        topRating:        topRated?.rating ?? null,
        topRatedPlatform: topRated?.platform ?? null,
        platformCount:    cluster.listings.length,
        savingsPct,
        listings: cluster.listings
          .sort((a, b) => a.price - b.price)
          .map(l => ({
            platform:       l.platform,
            price:          l.price,
            original_price: l.original_price,
            rating:         l.rating,
            review_count:   l.review_count,
            delivery_time:  l.delivery_time,
            product_url:    l.product_url,
            image:          l.image,
            name:           l.name,
            in_stock:       l.in_stock,
          })),
      };
    })
    .sort((a, b) => b.listings.length - a.listings.length);
}

module.exports = {
  matchProducts,
  normalize,
  productSimilarity,
  clusterScore,
  brandMismatch,
  levenshteinSimilarity,
  jaccardSimilarity,
};
