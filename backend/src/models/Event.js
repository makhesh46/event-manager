const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide event title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide event description']
  },
  category: {
    type: String,
    required: [true, 'Please provide event category'],
    enum: ['Conference', 'Workshop', 'Seminar', 'Concert', 'Sports', 'Exhibition', 'Other']
  },
  location: {
    type: String,
    required: [true, 'Please provide event location']
  },
  date: {
    type: Date,
    required: [true, 'Please provide event date']
  },
  time: {
    type: String,
    required: [true, 'Please provide event time']
  },
  duration: {
    type: String,
    default: ''
  },
  maxAttendees: {
    type: Number,
    required: [true, 'Please provide maximum attendees'],
    min: 1
  },
  currentAttendees: {
    type: Number,
    default: 0
  },
  price: {
    type: Number,
    required: [true, 'Please provide event price'],
    min: 0
  },
  image: {
    type: String,
    default: ''
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Event', eventSchema);
