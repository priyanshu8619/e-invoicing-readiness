const dayjs = require('dayjs');

function normalizeKey(k) {
  return k.toString().toLowerCase().replace(/[._\s\-]/g, '');
}

// get nested value by dot path (supports arrays with [i])
function getByPath(obj, path) {
  if (!obj) return undefined;
  const parts = path.replace(/\[(\d+)\]/g, '.$1').split('.');
  let cur = obj;
  for (const p of parts) {
    if (cur == null) return undefined;
    cur = cur[p];
  }
  return cur;
}

function isISODate(str) {
  if (typeof str !== 'string') return false;
  return dayjs(str, 'YYYY-MM-DD', true).isValid();
}

function isNumber(val) {
  return typeof val === 'number' || (!isNaN(val) && val !== '');
}

module.exports = { normalizeKey, getByPath, isISODate, isNumber };
