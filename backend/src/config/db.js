const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');
require('dotenv').config();

let host = process.env.MYSQLHOST || process.env.DB_HOST || '127.0.0.1';
let port = process.env.MYSQLPORT || process.env.DB_PORT || 3306;
let user = process.env.MYSQLUSER || process.env.DB_USER || 'root';
let password = process.env.MYSQLPASSWORD || process.env.DB_PASS || '';
let database = process.env.MYSQLDATABASE || process.env.DB_NAME || 'chit_chat_db';

// Self-healing check: If any resolved variable is a full MySQL URL (starts with mysql://), automatically parse it
const connectionUrlString = [host, database, user, password].find(
  val => typeof val === 'string' && val.trim().startsWith('mysql://')
);

if (connectionUrlString) {
  try {
    const parsedUrl = new URL(connectionUrlString.trim());
    host = parsedUrl.hostname;
    port = parsedUrl.port || 3306;
    user = parsedUrl.username || 'root';
    password = parsedUrl.password || '';
    database = parsedUrl.pathname.replace(/^\//, '') || 'chit_chat_db';
    console.log('🔌 [Database] Automatically detected and parsed full MySQL connection URL.');
  } catch (err) {
    console.warn('⚠️ [Database] Failed to parse connection string URL. Using standard variables.', err.message);
  }
}

// Initialize Sequelize instance with resolved credentials
let sequelize = new Sequelize(database, user, password, {
  host,
  port,
  dialect: 'mysql',
  logging: false, // Toggle console.log to debug raw queries
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

/**
 * Ensures the target MySQL database exists, then tests Sequelize authentication.
 */
const initDatabase = async () => {
  try {
    // 1. Create connection without database selection to run CREATE DATABASE
    const connection = await mysql.createConnection({
      host,
      port,
      user,
      password
    });
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
    await connection.end();
    console.log(`[Database] Schema '${database}' verified/created.`);

    // 2. Test Sequelize connection authentication
    await sequelize.authenticate();
    console.log('[Database] Sequelize connection established successfully.');
    
    return sequelize;
  } catch (error) {
    console.error('[Database] Critical error in database setup:', error.message);
    throw error;
  }
};

module.exports = {
  sequelize,
  initDatabase,
  Sequelize
};
