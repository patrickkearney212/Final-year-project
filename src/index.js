const express = require('express');
require('dotenv').config();
const userRoutes = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api', userRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('  GET    /api/users      - Get all users');
  console.log('  GET    /api/users/:id  - Get user by ID');
  console.log('  POST   /api/users      - Create new user');
  console.log('  PUT    /api/users/:id  - Update user');
  console.log('  DELETE /api/users/:id  - Delete user');
  console.log('  GET    /health         - Health check');
});

module.exports = app;
