const mongoose = require('mongoose');

const UploadSchema = new mongoose.Schema({
  uploadId: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
  country: { type: String },
  erp: { type: String },
  rowsParsed: { type: Number },
  rawSample: { type: mongoose.Schema.Types.Mixed }, // array of parsed rows
  originalFilename: { type: String }
});

module.exports = mongoose.model('Upload', UploadSchema);
