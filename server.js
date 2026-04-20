const express = require('express');
const cors = require('cors');
require('dotenv').config();

const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const userRoutes = require('./routes/users');
const resourceRoutes = require('./routes/resources');
const bookingRoutes = require('./routes/bookings');
const roleRoutes = require('./routes/roles');
const permissionRoutes = require('./routes/permissions');
const userSessionRoutes = require('./routes/sessions');
const availabilityBlockRoutes = require('./routes/availability_blocks');
const bookingStatusHistoryRoutes = require('./routes/booking_status_history');
const bookingNoteRoutes = require('./routes/booking_notes');
const notificationRoutes = require('./routes/notifications');
const auditLogRoutes = require('./routes/audit_log');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/permissions', permissionRoutes);
app.use('/api/sessions', userSessionRoutes);
app.use('/api/availability-blocks', availabilityBlockRoutes);
app.use('/api/booking-status-history', bookingStatusHistoryRoutes);
app.use('/api/booking-notes', bookingNoteRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/audit-log', auditLogRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  });
});

// Error handler middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info(`Server running on http://localhost:${PORT}`);
  logger.info('Available endpoints:');
  logger.info('  GET    /api/users       - Get all users');
  logger.info('  GET    /api/users/:id   - Get user by ID');
  logger.info('  POST   /api/users       - Create new user');
  logger.info('  PUT    /api/users/:id   - Update user');
  logger.info('  DELETE /api/users/:id   - Delete user');
  logger.info('  GET    /api/roles       - Get all roles');
  logger.info('  GET    /api/roles/:id   - Get role by ID');
  logger.info('  POST   /api/roles       - Create new role');
  logger.info('  PUT    /api/roles/:id   - Update role');
  logger.info('  DELETE /api/roles/:id   - Delete role');
  logger.info('  GET    /api/permissions              - Get all permissions');
  logger.info('  GET    /api/permissions/:id         - Get permission by ID');
  logger.info('  POST   /api/permissions              - Create new permission');
  logger.info('  PUT    /api/permissions/:id         - Update permission');
  logger.info('  DELETE /api/permissions/:id         - Delete permission');
  logger.info('  GET    /api/resources                - Get all resources');
  logger.info('  GET    /api/resources/:id            - Get resource by ID');
  logger.info('  POST   /api/resources                - Create new resource');
  logger.info('  PUT    /api/resources/:id            - Update resource');
  logger.info('  DELETE /api/resources/:id            - Delete resource');
  logger.info('  GET    /api/availability-blocks      - Get all availability blocks');
  logger.info('  POST   /api/availability-blocks      - Create new block');
  logger.info('  DELETE /api/availability-blocks/:id  - Delete block');
  logger.info('  GET    /api/bookings                 - Get all bookings');
  logger.info('  GET    /api/bookings/:id             - Get booking by ID');
  logger.info('  POST   /api/bookings                 - Create new booking');
  logger.info('  PUT    /api/bookings/:id             - Update booking');
  logger.info('  DELETE /api/bookings/:id             - Delete booking');
  logger.info('  GET    /api/booking-status-history        - Get all status changes');
  logger.info('  POST   /api/booking-status-history        - Record status change');
  logger.info('  GET    /api/booking-notes                 - Get all notes');
  logger.info('  POST   /api/booking-notes                 - Create new note');
  logger.info('  DELETE /api/booking-notes/:id             - Delete note');
  logger.info('  GET    /api/sessions                - Get all sessions');
  logger.info('  POST   /api/sessions                - Create new session');
  logger.info('  DELETE /api/sessions/:id            - Delete session');
  logger.info('  GET    /api/notifications           - Get all notifications');
  logger.info('  GET    /api/notifications/:id       - Get notification by ID');
  logger.info('  POST   /api/notifications           - Create new notification');
  logger.info('  PUT    /api/notifications/:id/read  - Mark notification as read');
  logger.info('  DELETE /api/notifications/:id       - Delete notification');
  logger.info('  GET    /api/audit-log               - Get all audit logs');
  logger.info('  GET    /api/audit-log/:id           - Get audit log by ID');
  logger.info('  POST   /api/audit-log               - Create audit log entry');
  logger.info('  GET    /health                      - Health check');
});

module.exports = app;
