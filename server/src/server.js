// Server Entry Point - Server startup, database connection, port binding
const app = require('./app');
const config = require('./config/config');
const { testConnection } = require('./config/database');

// Start server
const startServer = async () => {
  try {
    // Test database connection
    console.log('Testing database connection...');
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.error('Failed to connect to database. Exiting...');
      process.exit(1);
    }

    // Start listening
    const PORT = config.port;
    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════╗
║   Smart Dine API Server                    ║
║   Environment: ${config.nodeEnv.padEnd(28)}║
║   Port: ${PORT.toString().padEnd(35)}║
║   URL: http://localhost:${PORT.toString().padEnd(21)}║
╚════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error('Server startup error:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Promise Rejection:', err);
  process.exit(1);
});

// Start the server
startServer();

