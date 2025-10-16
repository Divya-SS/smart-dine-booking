// Booking Routes - Route definitions for booking endpoints
const express = require('express');
const router = express.Router();
const bookingController = require('./bookingController');
const { authenticate } = require('../../middleware/auth');
const { bookingLimiter } = require('../../middleware/rateLimiter');

// Public routes
router.post('/check-availability', bookingController.checkAvailability);

// Protected routes
router.post('/', authenticate, bookingLimiter, bookingController.createBooking);
router.get('/my-bookings', authenticate, bookingController.getMyBookings);
router.get('/:id', authenticate, bookingController.getBookingById);
router.put('/:id/cancel', authenticate, bookingController.cancelBooking);

module.exports = router;

