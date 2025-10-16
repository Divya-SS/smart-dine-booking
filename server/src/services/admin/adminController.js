// Admin Controller - HTTP handlers for admin endpoints
const adminService = require('./adminService');
const { asyncHandler } = require('../../middleware/errorHandler');

// ========== Restaurant Management ==========

// @desc    Create restaurant
// @route   POST /api/admin/restaurants
// @access  Private/Admin
const createRestaurant = asyncHandler(async (req, res) => {
  const restaurant = await adminService.createRestaurant(req.body);

  res.status(201).json({
    success: true,
    message: 'Restaurant created successfully',
    data: restaurant
  });
});

// @desc    Update restaurant
// @route   PUT /api/admin/restaurants/:id
// @access  Private/Admin
const updateRestaurant = asyncHandler(async (req, res) => {
  const result = await adminService.updateRestaurant(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Restaurant updated successfully',
    data: result
  });
});

// @desc    Delete restaurant
// @route   DELETE /api/admin/restaurants/:id
// @access  Private/Admin
const deleteRestaurant = asyncHandler(async (req, res) => {
  await adminService.deleteRestaurant(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Restaurant deleted successfully'
  });
});

// ========== Table Management ==========

// @desc    Create table
// @route   POST /api/admin/restaurants/:restaurantId/tables
// @access  Private/Admin
const createTable = asyncHandler(async (req, res) => {
  const table = await adminService.createTable(req.params.restaurantId, req.body);

  res.status(201).json({
    success: true,
    message: 'Table created successfully',
    data: table
  });
});

// @desc    Update table
// @route   PUT /api/admin/tables/:id
// @access  Private/Admin
const updateTable = asyncHandler(async (req, res) => {
  const result = await adminService.updateTable(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Table updated successfully',
    data: result
  });
});

// @desc    Delete table
// @route   DELETE /api/admin/tables/:id
// @access  Private/Admin
const deleteTable = asyncHandler(async (req, res) => {
  await adminService.deleteTable(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Table deleted successfully'
  });
});

// ========== Time Slot Management ==========

// @desc    Create time slots (bulk)
// @route   POST /api/admin/restaurants/:restaurantId/slots
// @access  Private/Admin
const createTimeSlots = asyncHandler(async (req, res) => {
  const result = await adminService.createTimeSlots(req.params.restaurantId, req.body);

  res.status(201).json({
    success: true,
    message: 'Time slots created successfully',
    data: result
  });
});

// ========== Booking Management ==========

// @desc    Get all bookings (admin view)
// @route   GET /api/admin/bookings
// @access  Private/Admin
const getAllBookings = asyncHandler(async (req, res) => {
  const filters = {
    status: req.query.status,
    date: req.query.date,
    restaurant_id: req.query.restaurant_id,
    page: req.query.page || 1,
    limit: req.query.limit || 20
  };

  const result = await adminService.getAllBookings(filters);

  res.status(200).json({
    success: true,
    data: result
  });
});

// @desc    Update booking status
// @route   PUT /api/admin/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!status) {
    res.status(400);
    throw new Error('Please provide status');
  }

  const result = await adminService.updateBookingStatus(req.params.id, status);

  res.status(200).json({
    success: true,
    message: 'Booking status updated successfully',
    data: result
  });
});

// ========== Dashboard ==========

// @desc    Get dashboard statistics
// @route   GET /api/admin/dashboard/stats
// @access  Private/Admin
const getDashboardStats = asyncHandler(async (req, res) => {
  const stats = await adminService.getDashboardStats();

  res.status(200).json({
    success: true,
    data: stats
  });
});

module.exports = {
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  createTable,
  updateTable,
  deleteTable,
  createTimeSlots,
  getAllBookings,
  updateBookingStatus,
  getDashboardStats
};

