const app = require('./server');
const { initDatabase, sequelize } = require('./config/db');
const { initBot } = require('./discord/bot');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

/**
 * Main bootstrap script.
 */
const startServer = async () => {
  try {
    console.log('🚀 [Bootstrap] Starting Chit Chat Server...');

    // 1. Auto-create database schema & authenticate
    await initDatabase();

    // 2. Synchronize models (force: false preserves existing records on hot-reloads)
    await sequelize.sync({ force: false });
    console.log('✔ [Bootstrap] Database schema synchronization successful.');

    // 3. Initiate Discord Bot connection
    await initBot();

    // 4. Start listening for HTTP REST requests
    app.listen(PORT, () => {
      console.log(`📡 [Bootstrap] API server active on port ${PORT}`);
      console.log(`🔗 API Base: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ [Bootstrap] Critical startup crash:', error.message);
    process.exit(1);
  }
};

startServer();
