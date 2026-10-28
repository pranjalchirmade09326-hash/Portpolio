const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

let pool = null;
let isConnected = false;

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'portfolio_db',
    port: Number(process.env.DB_PORT) || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  // Verify connection asynchronously
  pool.getConnection()
    .then(conn => {
      isConnected = true;
      console.log('✅ [MySQL Database] Connected successfully to ' + (process.env.DB_NAME || 'portfolio_db'));
      conn.release();
    })
    .catch(err => {
      isConnected = false;
      console.log('⚠️ [MySQL Notice] Could not connect to MySQL (' + err.code + '). Using local JSON backup mode.');
      console.log('💡 Tip: Make sure MySQL is running and DB_PASSWORD in backend/.env is correct.');
    });
} catch (e) {
  isConnected = false;
  console.log('⚠️ [MySQL Setup] Initialized in fallback mode:', e.message);
}

module.exports = {
  pool,
  isDbConnected: () => isConnected
};
