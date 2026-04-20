const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: 'postgres',  // Connect to default database
  connectionTimeoutMillis: 3000,
});

pool.query(
  `SELECT datname FROM pg_database WHERE datname NOT LIKE 'template%' ORDER BY datname`,
  (err, res) => {
    if (err) {
      console.error('❌ Error:', err.message);
    } else {
      console.log('📊 Available databases:');
      res.rows.forEach(row => console.log(`   - ${row.datname}`));
    }
    pool.end();
  }
);

setTimeout(() => {
  console.error('❌ Timeout');
  process.exit(1);
}, 5000);
