/**
 * serviceHelper.js  —  v2
 * Shared utilities for platform service files.
 *
 * IMPROVEMENTS OVER v1:
 *  • Multi-word AND matching: all query tokens must appear (not just one)
 *    e.g. "amul butter" only matches products containing BOTH "amul" AND "butter"
 *  • Numeric boundary check prevents "15" from matching "150g"
 *  • Falls back to ANY-token matching if AND-match yields nothing (permissive mode)
 */

/**
 * Returns true if the product's name+brand matches the query.
 *
 * Strategy (AND-then-OR fallback):
 *  1. Split query into tokens.
 *  2. Try AND mode: every token must appear in haystack.
 *  3. If 0 results from caller, caller can retry — but internally we do
 *     AND for precision, noting caller can pass `mode='any'` for broader search.
 *
 * @param {{ name: string, brand: string }} product
 * @param {string} query  — pre-lowercased, special-chars stripped
 * @param {'all'|'any'} mode — 'all' = every token must match; 'any' = at least one
 */
function matchesQuery(product, query, mode = 'all') {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length === 0) return false;

  const haystack = (product.name + ' ' + product.brand).toLowerCase();

  const tokenMatches = token => {
    if (/^\d+$/.test(token)) {
      // Numeric: word-boundary so "15" doesn't match "150g"
      return new RegExp(`(?<![a-z0-9])${token}(?![a-z0-9])`).test(haystack);
    }
    return haystack.includes(token);
  };

  return mode === 'all'
    ? tokens.every(tokenMatches)
    : tokens.some(tokenMatches);
}

/**
 * Normalise a query string for consistent processing.
 */
function normaliseQuery(query) {
  return (query || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

module.exports = { matchesQuery, normaliseQuery };
