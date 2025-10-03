const mongoose = require('mongoose');

const connect = async () => {
  const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/einvoicing';
  await mongoose.connect(mongoUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
  console.log('MongoDB connected', mongoUrl);
};

module.exports = { connect };
