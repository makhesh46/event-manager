const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  getBooking,
  cancelBooking,
  deleteBooking
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .post(protect, createBooking)
  .get(protect, authorize('admin'), getAllBookings);

router.route('/my-bookings')
  .get(protect, getMyBookings);

router.route('/:id')
  .get(protect, getBooking)
  .delete(protect, authorize('admin'), deleteBooking);

router.route('/:id/cancel')
  .put(protect, cancelBooking);

module.exports = router;
