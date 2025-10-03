const express = require('express');
const cors = require('cors');       // <-- import cors
const app = express();
const uploadRoutes = require('./routes/uploadRoutes');
const analyzeRoutes = require('./routes/analyzeRoutes');
const reportRoutes = require('./routes/reportRoutes');

// Enable CORS for all origins (frontend on localhost:3000)
app.use(cors());                    // <-- add cors here

app.use(express.json());

// Your API routes
app.use('/', uploadRoutes);
app.use('/', analyzeRoutes);
app.use('/', reportRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
