
require('dotenv').config();

const app = require('./src/app');
const connectDatabase = require('./src/config/database');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log('================================');
      console.log('       APD RECORDS API');
      console.log('================================');
      console.log(`Server running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log('Database: apd_records');
      console.log('================================');
    });
  } catch (error) {
    console.error('Failed to start APD Records API.');
    console.error(error.message);
    process.exit(1);
  }
}

startServer();
