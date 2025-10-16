// Restaurant Service - Database operations for restaurants
const { pool } = require('../../config/database');

// Get all restaurants with filters and pagination
const getAllRestaurants = async (filters = {}) => {
  const { location, cuisine, search, page = 1, limit = 10 } = filters;
  
  // Calculate offset
  const offset = (page - 1) * limit;
  
  // Build WHERE clause
  const conditions = ['status = ?'];
  const params = ['active'];

  if (location) {
    conditions.push('location LIKE ?');
    params.push(`%${location}%`);
  }

  if (cuisine) {
    conditions.push('cuisine LIKE ?');
    params.push(`%${cuisine}%`);
  }

  if (search) {
    conditions.push('(name LIKE ? OR description LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  const whereClause = conditions.join(' AND ');

  // Get total count
  const [countResult] = await pool.query(
    `SELECT COUNT(*) as total FROM restaurants WHERE ${whereClause}`,
    params
  );
  const total = countResult[0].total;

  // Get restaurants
  const [restaurants] = await pool.query(
    `SELECT id, name, description, cuisine, location, address, phone, email, 
            image_url, opening_time, closing_time, status, created_at
     FROM restaurants 
     WHERE ${whereClause}
     ORDER BY created_at DESC
     LIMIT ? OFFSET ?`,
    [...params, parseInt(limit), parseInt(offset)]
  );

  return {
    restaurants,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit)
    }
  };
};

// Get restaurant by ID with tables
const getRestaurantById = async (restaurantId) => {
  // Get restaurant details
  const [restaurants] = await pool.query(
    `SELECT id, name, description, cuisine, location, address, phone, email,
            image_url, opening_time, closing_time, status, created_at
     FROM restaurants WHERE id = ? AND status = 'active'`,
    [restaurantId]
  );

  if (restaurants.length === 0) {
    throw new Error('Restaurant not found');
  }

  const restaurant = restaurants[0];

  // Get tables for this restaurant
  const [tables] = await pool.query(
    'SELECT id, table_number, capacity, status FROM tables WHERE restaurant_id = ?',
    [restaurantId]
  );

  restaurant.tables = tables;

  return restaurant;
};

// Get unique cuisines list
const getCuisines = async () => {
  const [results] = await pool.query(
    'SELECT DISTINCT cuisine FROM restaurants WHERE status = "active" AND cuisine IS NOT NULL ORDER BY cuisine'
  );

  return results.map(row => row.cuisine);
};

// Get unique locations list
const getLocations = async () => {
  const [results] = await pool.query(
    'SELECT DISTINCT location FROM restaurants WHERE status = "active" AND location IS NOT NULL ORDER BY location'
  );

  return results.map(row => row.location);
};

// Get available time slots for a restaurant on a specific date
const getTimeSlots = async (restaurantId, date) => {
  // Verify restaurant exists
  const [restaurants] = await pool.query(
    'SELECT id FROM restaurants WHERE id = ? AND status = "active"',
    [restaurantId]
  );

  if (restaurants.length === 0) {
    throw new Error('Restaurant not found');
  }

  // Get time slots for the date
  const [slots] = await pool.query(
    'SELECT id, slot_time as time, available_tables FROM time_slots WHERE restaurant_id = ? AND date = ? ORDER BY slot_time',
    [restaurantId, date]
  );

  return {
    restaurant_id: parseInt(restaurantId),
    date,
    slots
  };
};

module.exports = {
  getAllRestaurants,
  getRestaurantById,
  getCuisines,
  getLocations,
  getTimeSlots
};

