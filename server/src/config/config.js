// Configuration file - Environment variables handler
require('dotenv').config();

module.exports = {
  // Server configuration
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Database configuration
  db: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'smart_dine_db',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  },
  
  // JWT configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'your_secret_key',
    expire: process.env.JWT_EXPIRE || '24h'
  },
  
  // CORS configuration
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5174'
};

