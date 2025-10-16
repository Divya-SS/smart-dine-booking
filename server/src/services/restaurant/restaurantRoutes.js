// Restaurant Routes - Route definitions for restaurant endpoints
const express = require('express');
const router = express.Router();
const restaurantController = require('./restaurantController');

// Public routes
// Note: Specific routes before parameterized routes
router.get('/cuisines', restaurantController.getCuisines);
router.get('/locations', restaurantController.getLocations);
router.get('/:id/slots', restaurantController.getTimeSlots);
router.get('/:id', restaurantController.getRestaurantById);
router.get('/', restaurantController.getAllRestaurants);

module.exports = router;

