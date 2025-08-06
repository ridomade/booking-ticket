// Import MySQL2 with promise support to enable async/await usage
const mysql = require("mysql2/promise");

// Import dotenv to load environment variables from .env file
require("dotenv").config();

/**
 * @desc    Create a connection pool to the MySQL database
 *          - Uses environment variables for database credentials
 *          - Enables connection pooling for efficient database usage
 */
const pool = mysql.createPool({
    host: process.env.DB_HOST, // Database host (e.g., localhost, 127.0.0.1, or a remote server)
    user: process.env.DB_USER, // Database username
    password: process.env.DB_PASSWORD, // Database password
    database: process.env.DB_NAME, // Database name
    waitForConnections: true, // Determines whether connection requests should wait if the pool is full
    connectionLimit: 10, // Maximum number of concurrent connections in the pool
    queueLimit: 0, // Maximum number of connection requests in the queue (0 means unlimited)
});

// Export the connection pool to be used in other parts of the project
module.exports = pool;
