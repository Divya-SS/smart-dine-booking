// Admin Routes - Route definitions for admin endpoints
const express = require('express');
const router = express.Router();
const adminController = require('./adminController');
const { authenticate, isAdmin } = require('../../middleware/auth');

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(isAdmin);

// Restaurant management
router.post('/restaurants', adminController.createRestaurant);
router.put('/restaurants/:id', adminController.updateRestaurant);
router.delete('/restaurants/:id', adminController.deleteRestaurant);

// Table management
router.post('/restaurants/:restaurantId/tables', adminController.createTable);
router.put('/tables/:id', adminController.updateTable);
router.delete('/tables/:id', adminController.deleteTable);

// Time slot management
router.post('/restaurants/:restaurantId/slots', adminController.createTimeSlots);

// Booking management
router.get('/bookings', adminController.getAllBookings);
router.put('/bookings/:id/status', adminController.updateBookingStatus);

// Dashboard
router.get('/dashboard/stats', adminController.getDashboardStats);

module.exports = router;

