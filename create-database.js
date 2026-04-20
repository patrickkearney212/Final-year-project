const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: 'postgres', // Connect to default database
  connectionTimeoutMillis: 3000,
});

console.log('Creating database "ServerManagement"...');

pool.query('CREATE DATABASE "ServerManagement"', (err, res) => {
  if (err) {
    if (err.message.includes('already exists')) {
      console.log('✅ Database already exists');
    } else {
      console.error('❌ Error creating database:', err.message);
      process.exit(1);
    }
  } else {
    console.log('✅ Database created successfully');
  }
  pool.end();
});

setTimeout(() => {
  console.error('❌ Timeout');
  process.exit(1);
}, 5000);
