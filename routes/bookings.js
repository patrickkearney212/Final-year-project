const express = require('express');
const BookingController = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');
const requireAdmin = require('../middleware/requireAdmin');
const router = express.Router();

// Logged-in users
router.get('/check-availability', authMiddleware, BookingController.checkAvailability);
router.get('/user/:userId', authMiddleware, BookingController.getUserBookings);
router.get('/resource/:resourceId', authMiddleware, BookingController.getResourceBookings);
router.get('/:id', authMiddleware, BookingController.getBookingById);
router.post('/', authMiddleware, BookingController.createBooking);
//admin-only routes
router.get('/', authMiddleware, requireAdmin, BookingController.getBookings);
router.put('/:id/status', authMiddleware, requireAdmin, BookingController.updateBookingStatus);
router.put('/:id', authMiddleware, requireAdmin, BookingController.updateBooking);
router.delete('/:id', authMiddleware, requireAdmin, BookingController.deleteBooking);
module.exports = router;

