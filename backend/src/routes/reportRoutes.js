const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

router.get('/report/:reportId', reportController.getReportHandler);

module.exports = router;
