const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  reportId: { type: String, required: true, unique: true },
  uploadId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  scores: { type: mongoose.Schema.Types.Mixed },
  reportJson: { type: mongoose.Schema.Types.Mixed },
  meta: { type: mongoose.Schema.Types.Mixed }
});

module.exports = mongoose.model('Report', ReportSchema);
