const Report = require('../models/Report');

async function getReportHandler(req, res) {
  try {
    const { reportId } = req.params;
    const rep = await Report.findOne({ reportId }).lean();
    if (!rep) return res.status(404).json({ error: 'report not found' });
    return res.json(rep.reportJson);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'get report failed', details: err.message });
  }
}

module.exports = { getReportHandler };
