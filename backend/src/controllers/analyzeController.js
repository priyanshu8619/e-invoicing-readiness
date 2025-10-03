const { v4: uuidv4 } = require('uuid');
const Upload = require('../models/Upload');
const Report = require('../models/Report');
const { detectFields } = require('../services/mappingService');
const { runAllRules, computeScores } = require('../services/scoringService');

async function analyzeHandler(req, res) {
  try {
    const { uploadId, questionnaire } = req.body;
    if (!uploadId) return res.status(400).json({ error: 'uploadId required' });

    const upload = await Upload.findOne({ uploadId }).lean();
    if (!upload) return res.status(404).json({ error: 'upload not found' });

    const rows = upload.rawSample || [];

    // mapping
    const mapping = detectFields(rows);

    // rules
    const ruleResults = runAllRules(rows);

    // scoring
    const scores = computeScores(rows.length, mapping, ruleResults, questionnaire || {});

    // gaps: combine mapping missing + rule failures summary
    const gaps = [];
    mapping.missing.forEach(m => gaps.push(`Missing ${m}`));
    ruleResults.ruleFindings.forEach(r => {
      if (!r.ok) gaps.push(`Rule failed: ${r.rule}`);
    });

    const reportId = `r_${uuidv4().slice(0,8)}`;
    const reportJson = {
      reportId,
      uploadId,
      scores: scores.scores,
      coverage: mapping,
      ruleFindings: ruleResults.ruleFindings.map(r => {
        // simplify for output
        return { rule: r.rule, ok: r.ok, examples: r.failures || [] };
      }),
      gaps,
      meta: {
        rowsParsed: rows.length,
        country: upload.country || null,
        erp: upload.erp || null,
        db: 'mongodb'
      }
    };

    const rep = new Report({
      reportId,
      uploadId,
      scores: scores.scores,
      reportJson,
      meta: reportJson.meta
    });
    await rep.save();

    return res.json(reportJson);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'analyze failed', details: err.message });
  }
}

module.exports = { analyzeHandler };
