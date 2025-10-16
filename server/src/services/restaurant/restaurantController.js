// Restaurant Controller - HTTP handlers for restaurant endpoints
const restaurantService = require('./restaurantService');
const { asyncHandler } = require('../../middleware/errorHandler');

// @desc    Get all restaurants with filters
// @route   GET /api/restaurants
// @access  Public
const getAllRestaurants = asyncHandler(async (req, res) => {
  const filters = {
    location: req.query.location,
    cuisine: req.query.cuisine,
    search: req.query.search,
    page: req.query.page || 1,
    limit: req.query.limit || 10
  };

  const result = await restaurantService.getAllRestaurants(filters);

  res.status(200).json({
    success: true,
    data: result
  });
});

// @desc    Get restaurant by ID
// @route   GET /api/restaurants/:id
// @access  Public
const getRestaurantById = asyncHandler(async (req, res) => {
  const restaurant = await restaurantService.getRestaurantById(req.params.id);

  res.status(200).json({
    success: true,
    data: restaurant
  });
});

// @desc    Get cuisines list
// @route   GET /api/restaurants/cuisines
// @access  Public
const getCuisines = asyncHandler(async (req, res) => {
  const cuisines = await restaurantService.getCuisines();

  res.status(200).json({
    success: true,
    data: cuisines
  });
});

// @desc    Get locations list
// @route   GET /api/restaurants/locations
// @access  Public
const getLocations = asyncHandler(async (req, res) => {
  const locations = await restaurantService.getLocations();

  res.status(200).json({
    success: true,
    data: locations
  });
});

// @desc    Get available time slots
// @route   GET /api/restaurants/:id/slots
// @access  Public
const getTimeSlots = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { date } = req.query;

  if (!date) {
    res.status(400);
    throw new Error('Please provide a date');
  }

  const slots = await restaurantService.getTimeSlots(id, date);

  res.status(200).json({
    success: true,
    data: slots
  });
});

module.exports = {
  getAllRestaurants,
  getRestaurantById,
  getCuisines,
  getLocations,
  getTimeSlots
};

