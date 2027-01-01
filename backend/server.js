
require('dotenv').config();

const app = require('./src/app');
const connectDatabase = require('./src/config/database');

const PORT = Number(process.env.PORT) || 5000;
const HOST = '0.0.0.0';

async function startServer() {
  try {
    console.log('Starting APD RECORDS API...');

    await connectDatabase();

    const server = app.listen(PORT, HOST, () => {
      console.log('================================');
      console.log('       APD RECORDS API');
      console.log('================================');
      console.log(`Server running at http://${HOST}:${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log('Database: apd_records');
      console.log('================================');
    });

    server.on('error', (error) => {
      console.error('HTTP server error:', error);
      process.exit(1);
    });

  } catch (error) {
    console.error('Failed to start APD Records API:', error);
    process.exit(1);
  }
}

startServer();
