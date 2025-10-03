const express = require('express');
const router = express.Router();
const bodyParser = require('body-parser');
const analyzeController = require('../controllers/analyzeController');

router.use(bodyParser.json({ limit: '1mb' }));

router.post('/analyze', analyzeController.analyzeHandler);

module.exports = router;
