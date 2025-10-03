const { v4: uuidv4 } = require('uuid');
const Upload = require('../models/Upload');
const { parseCsvString, parseJsonString } = require('../services/parserService');

async function uploadHandler(req, res) {
  try {
    // Two modes:
    // - multipart/form-data with file in req.file (Multer)
    // - JSON body { text: "<csv or json string>", country, erp }
    const country = req.body.country || req.query.country;
    const erp = req.body.erp || req.query.erp;
    const uploadId = `u_${uuidv4().slice(0,8)}`;

    let rows = [];
    let originalFilename = null;

    if (req.file && req.file.buffer) {
      const content = req.file.buffer.toString('utf8');
      originalFilename = req.file.originalname;
      // try parse as JSON first, else CSV
      try {
        rows = await parseJsonString(content, 200);
        if (!rows || rows.length === 0) {
          rows = await parseCsvString(content, 200);
        }
      } catch (e) {
        // fallback parse CSV
        rows = await parseCsvString(content, 200);
      }
    } else if (req.body.text) {
      const text = req.body.text;
      originalFilename = 'pasted';
      try {
        rows = await parseJsonString(text, 200);
        if (!rows || rows.length === 0) rows = await parseCsvString(text, 200);
      } catch (e) {
        // try CSV parse
        rows = await parseCsvString(text, 200);
      }
    } else {
      return res.status(400).json({ error: 'no file or text provided' });
    }

    const doc = new Upload({
      uploadId,
      country,
      erp,
      rowsParsed: rows.length,
      rawSample: rows,
      originalFilename
    });

    await doc.save();
return res.json({
  uploadId: doc.uploadId,
  preview: rows.slice(0, 20)  // first 20 rows back to frontend
});

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'upload failed', details: err.message });
  }
}

module.exports = { uploadHandler };
