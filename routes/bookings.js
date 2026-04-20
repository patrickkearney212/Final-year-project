const express = require('express');
const BookingController = require('../controllers/bookingController');

const router = express.Router();

// Get all bookings with optional status filter
router.get('/', BookingController.getBookings);

// Check availability for a time period
router.get('/check-availability', BookingController.checkAvailability);

// Get booking by ID
router.get('/:id', BookingController.getBookingById);

// Get all bookings for a specific user
router.get('/user/:userId', BookingController.getUserBookings);

// Get all bookings for a specific resource
router.get('/resource/:resourceId', BookingController.getResourceBookings);

// Create new booking
router.post('/', BookingController.createBooking);

// Update booking status (with history tracking)
router.put('/:id/status', BookingController.updateBookingStatus);

// Update booking details
router.put('/:id', BookingController.updateBooking);

// Delete booking
router.delete('/:id', BookingController.deleteBooking);

module.exports = router;
