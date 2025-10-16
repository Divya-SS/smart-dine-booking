// Booking Controller - HTTP handlers for booking endpoints
const bookingService = require('./bookingService');
const { asyncHandler } = require('../../middleware/errorHandler');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const { restaurant_id, table_id, booking_date, booking_time, num_guests, special_requests } = req.body;

  // Validate required fields
  if (!restaurant_id || !table_id || !booking_date || !booking_time || !num_guests) {
    res.status(400);
    throw new Error('Please provide all required fields: restaurant_id, table_id, booking_date, booking_time, num_guests');
  }

  const bookingData = {
    userId: req.user.id,
    restaurantId: restaurant_id,
    tableId: table_id,
    bookingDate: booking_date,
    bookingTime: booking_time,
    numGuests: num_guests,
    specialRequests: special_requests
  };

  const booking = await bookingService.createBooking(bookingData);

  res.status(201).json({
    success: true,
    message: 'Booking created successfully',
    data: booking
  });
});

// @desc    Get user's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
const getMyBookings = asyncHandler(async (req, res) => {
  const filters = {
    status: req.query.status,
    page: req.query.page || 1,
    limit: req.query.limit || 10
  };

  const result = await bookingService.getUserBookings(req.user.id, filters);

  res.status(200).json({
    success: true,
    data: result
  });
});

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = asyncHandler(async (req, res) => {
  const booking = await bookingService.getBookingById(req.params.id);

  // Check if user owns this booking or is admin
  if (booking.user.email !== req.user.email && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this booking');
  }

  res.status(200).json({
    success: true,
    data: booking
  });
});

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = asyncHandler(async (req, res) => {
  const result = await bookingService.cancelBooking(req.params.id, req.user.id);

  res.status(200).json({
    success: true,
    message: 'Booking cancelled successfully',
    data: result
  });
});

// @desc    Check table availability
// @route   POST /api/bookings/check-availability
// @access  Public
const checkAvailability = asyncHandler(async (req, res) => {
  const { restaurant_id, booking_date, booking_time, num_guests } = req.body;

  if (!restaurant_id || !booking_date || !booking_time || !num_guests) {
    res.status(400);
    throw new Error('Please provide all required fields: restaurant_id, booking_date, booking_time, num_guests');
  }

  const availability = await bookingService.checkAvailability(
    restaurant_id,
    booking_date,
    booking_time,
    num_guests
  );

  res.status(200).json({
    success: true,
    data: availability
  });
});

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  checkAvailability
};

