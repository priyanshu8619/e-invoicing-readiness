const app = require('./app');
const { connect } = require('./config/db');

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await connect();
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start', err);
    process.exit(1);
  }
})();
