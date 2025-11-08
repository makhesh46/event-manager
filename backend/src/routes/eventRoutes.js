const express = require('express');
const router = express.Router();
const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  getEventStats
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
  .get(getEvents)
  .post(protect, authorize('admin'), upload.single('image'), createEvent);

router.route('/stats/overview')
  .get(protect, authorize('admin'), getEventStats);

router.route('/:id')
  .get(getEvent)
  .put(protect, authorize('admin'), upload.single('image'), updateEvent)
  .delete(protect, authorize('admin'), deleteEvent);

module.exports = router;
