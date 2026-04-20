const express = require('express');
const BookingStatusHistoryController = require('../controllers/bookingStatusHistoryController');

const router = express.Router();

router.get('/', BookingStatusHistoryController.getAll);
router.get('/:id', BookingStatusHistoryController.getById);
router.get('/booking/:bookingId', BookingStatusHistoryController.getByBookingId);
router.post('/', BookingStatusHistoryController.create);
router.get('/booking/:bookingId/latest', BookingStatusHistoryController.getLatestChange);

module.exports = router;
