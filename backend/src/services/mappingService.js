const stringSimilarity = require('string-similarity');
const { normalizeKey } = require('../utils/helpers');
const schema = require('../utils/schema');

function flattenObjKeys(obj, prefix = '') {
  const keys = [];
  if (obj == null) return keys;
  if (typeof obj !== 'object' || Array.isArray(obj)) {
    keys.push(prefix.replace(/^\./, ''));
    return keys;
  }
  for (const k of Object.keys(obj)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (typeof obj[k] === 'object' && !Array.isArray(obj[k])) {
      keys.push(...flattenObjKeys(obj[k], p));
    } else {
      keys.push(p);
    }
  }
  return keys;
}

function detectFields(sampleRows = []) {
  // collect sample field names from first row (or union of keys)
  const first = sampleRows[0] || {};
  const presentKeys = flattenObjKeys(first).map(k => ({ raw: k, norm: normalizeKey(k) }));
  const schemaTargets = schema.fields.map(f => f.path);

  const matched = [];
  const close = [];
  const missing = [];

  const presentNorms = presentKeys.map(p => p.norm);
  for (const target of schemaTargets) {
    const targetNorm = normalizeKey(target.split('.').pop()); // compare by last path segment
    // direct match by norm
    let found = null;
    for (const pk of presentKeys) {
      if (pk.norm === targetNorm) { found = pk.raw; break; }
    }
    if (found) {
      matched.push(target);
      continue;
    }
    // similarity scan
    const candidates = presentKeys.map(p => p.norm);
    const { bestMatch } = stringSimilarity.findBestMatch(targetNorm, candidates);
    if (bestMatch.rating >= 0.6) {
      const candidateRaw = presentKeys[candidates.indexOf(bestMatch.target)].raw;
      close.push({ target, candidate: candidateRaw, confidence: bestMatch.rating });
    } else {
      missing.push(target);
    }
  }

  return { matched, close, missing };
}

module.exports = { detectFields };
