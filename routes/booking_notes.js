const express = require('express');
const BookingNoteController = require('../controllers/bookingNoteController');

const router = express.Router();

router.get('/', BookingNoteController.getAll);
router.get('/:id', BookingNoteController.getById);
router.get('/booking/:bookingId', BookingNoteController.getByBookingId);
router.get('/booking/:bookingId/public', BookingNoteController.getPublicByBookingId);
router.post('/', BookingNoteController.create);
router.put('/:id', BookingNoteController.update);
router.delete('/:id', BookingNoteController.delete);

module.exports = router;
