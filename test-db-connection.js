const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  connectionTimeoutMillis: 3000,
});

console.log('Testing connection with:');
console.log(`  User: ${process.env.DB_USER}`);
console.log(`  Host: ${process.env.DB_HOST}`);
console.log(`  Port: ${process.env.DB_PORT}`);
console.log(`  Database: ${process.env.DB_NAME}`);
console.log('');

pool.on('error', (err) => {
  console.error('❌ Pool Error:', err.message);
  process.exit(1);
});

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Query Failed:', err.message);
    console.error('Code:', err.code);
  } else {
    console.log('✅ Connected! Server time:', res.rows[0].now);
  }
  pool.end();
});

setTimeout(() => {
  console.error('❌ Connection timeout after 5 seconds');
  process.exit(1);
}, 5000);
