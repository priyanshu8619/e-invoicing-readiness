const csv = require('csv-parser');
const stream = require('stream');

async function parseCsvString(csvString, limit = 200) {
  return new Promise((resolve, reject) => {
    const results = [];
    const s = new stream.Readable();
    s.push(csvString);
    s.push(null);

    s.pipe(csv())
      .on('data', (data) => {
        if (results.length < limit) results.push(data);
      })
      .on('end', () => resolve(results))
      .on('error', (err) => reject(err));
  });
}

async function parseJsonString(jsonString, limit = 200) {
  const parsed = JSON.parse(jsonString);
  // If array of objects
  if (Array.isArray(parsed)) {
    return parsed.slice(0, limit);
  }
  // If object contains "invoices" or similar, attempt to find first array
  if (typeof parsed === 'object') {
    // if single invoice, wrap
    if (!Array.isArray(parsed)) {
      return [parsed];
    }
  }
  return [];
}

module.exports = { parseCsvString, parseJsonString };
