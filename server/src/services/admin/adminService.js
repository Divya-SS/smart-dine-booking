// Admin Service - CRUD operations for admin functionality
const { pool } = require('../../config/database');

// ========== Restaurant Management ==========

// Create restaurant
const createRestaurant = async (restaurantData) => {
  const { name, description, cuisine, location, address, phone, email, image_url, opening_time, closing_time } = restaurantData;

  const [result] = await pool.query(
    `INSERT INTO restaurants (name, description, cuisine, location, address, phone, email, image_url, opening_time, closing_time, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, description || null, cuisine || null, location, address || null, phone || null, email || null, image_url || null, opening_time || null, closing_time || null, 'active']
  );

  return {
    id: result.insertId,
    name,
    status: 'active'
  };
};

// Update restaurant
const updateRestaurant = async (restaurantId, updateData) => {
  const fields = [];
  const values = [];

  // Build dynamic update query
  Object.keys(updateData).forEach(key => {
    if (updateData[key] !== undefined) {
      fields.push(`${key} = ?`);
      values.push(updateData[key]);
    }
  });

  if (fields.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(restaurantId);

  await pool.query(
    `UPDATE restaurants SET ${fields.join(', ')} WHERE id = ?`,
    values
  );

  return { id: restaurantId, message: 'Restaurant updated successfully' };
};

// Delete restaurant
const deleteRestaurant = async (restaurantId) => {
  const [result] = await pool.query('DELETE FROM restaurants WHERE id = ?', [restaurantId]);

  if (result.affectedRows === 0) {
    throw new Error('Restaurant not found');
  }

  return { message: 'Restaurant deleted successfully' };
};

// ========== Table Management ==========

// Create table
const createTable = async (restaurantId, tableData) => {
  const { table_number, capacity } = tableData;

  // Verify restaurant exists
  const [restaurants] = await pool.query('SELECT id FROM restaurants WHERE id = ?', [restaurantId]);
  
  if (restaurants.length === 0) {
    throw new Error('Restaurant not found');
  }

  const [result] = await pool.query(
    'INSERT INTO tables (restaurant_id, table_number, capacity, status) VALUES (?, ?, ?, ?)',
    [restaurantId, table_number, capacity, 'available']
  );

  return {
    id: result.insertId,
    restaurant_id: restaurantId,
    table_number,
    capacity,
    status: 'available'
  };
};

// Update table
const updateTable = async (tableId, updateData) => {
  const { capacity, status } = updateData;
  const fields = [];
  const values = [];

  if (capacity !== undefined) {
    fields.push('capacity = ?');
    values.push(capacity);
  }

  if (status !== undefined) {
    fields.push('status = ?');
    values.push(status);
  }

  if (fields.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(tableId);

  await pool.query(
    `UPDATE tables SET ${fields.join(', ')} WHERE id = ?`,
    values
  );

  return { id: tableId, message: 'Table updated successfully' };
};

// Delete table
const deleteTable = async (tableId) => {
  const [result] = await pool.query('DELETE FROM tables WHERE id = ?', [tableId]);

  if (result.affectedRows === 0) {
    throw new Error('Table not found');
  }

  return { message: 'Table deleted successfully' };
};

// ========== Time Slot Management ==========

// Create time slots (bulk)
const createTimeSlots = async (restaurantId, slotsData) => {
  const { date, slots } = slotsData;

  // Verify restaurant exists
  const [restaurants] = await pool.query('SELECT id FROM restaurants WHERE id = ?', [restaurantId]);
  
  if (restaurants.length === 0) {
    throw new Error('Restaurant not found');
  }

  // Insert slots
  const values = slots.map(slot => [restaurantId, slot.time, date, slot.available_tables]);
  
  await pool.query(
    'INSERT INTO time_slots (restaurant_id, slot_time, date, available_tables) VALUES ?',
    [values]
  );

  return { created: slots.length };
};

// ========== Booking Management ==========

// Get all bookings with filters (admin view)
const getAllBookings = async (filters = {}) => {
  const { status, date, restaurant_id, page = 1, limit = 20 } = filters;
  
  const offset = (page - 1) * limit;
  const conditions = [];
  const params = [];

  if (status) {
    conditions.push('b.status = ?');
    params.push(status);
  }

  if (date) {
    conditions.push('b.booking_date = ?');
    params.push(date);
  }

  if (restaurant_id) {
    conditions.push('b.restaurant_id = ?');
    params.push(restaurant_id);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  // Get total count
  const [countResult] = await pool.query(
    `SELECT COUNT(*) as total FROM bookings b ${whereClause}`,
    params
  );
  const total = countResult[0].total;

  // Get bookings
  const [bookings] = await pool.query(
    `SELECT 
       b.id, b.booking_date, b.booking_time, b.num_guests, b.status, b.special_requests, b.created_at,
       u.name as user_name, u.email as user_email, u.phone as user_phone,
       r.name as restaurant_name,
       t.table_number
     FROM bookings b
     JOIN users u ON b.user_id = u.id
     JOIN restaurants r ON b.restaurant_id = r.id
     JOIN tables t ON b.table_id = t.id
     ${whereClause}
     ORDER BY b.booking_date DESC, b.booking_time DESC
     LIMIT ? OFFSET ?`,
    [...params, parseInt(limit), parseInt(offset)]
  );

  const formattedBookings = bookings.map(booking => ({
    id: booking.id,
    user: {
      name: booking.user_name,
      email: booking.user_email,
      phone: booking.user_phone
    },
    restaurant: {
      name: booking.restaurant_name
    },
    table: {
      table_number: booking.table_number
    },
    booking_date: booking.booking_date,
    booking_time: booking.booking_time,
    num_guests: booking.num_guests,
    status: booking.status,
    special_requests: booking.special_requests,
    created_at: booking.created_at
  }));

  return {
    bookings: formattedBookings,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit)
    }
  };
};

// Update booking status
const updateBookingStatus = async (bookingId, status) => {
  const [result] = await pool.query(
    'UPDATE bookings SET status = ? WHERE id = ?',
    [status, bookingId]
  );

  if (result.affectedRows === 0) {
    throw new Error('Booking not found');
  }

  return { id: bookingId, status };
};

// ========== Dashboard Statistics ==========

// Get dashboard statistics
const getDashboardStats = async () => {
  // Get total restaurants
  const [restaurantCount] = await pool.query(
    'SELECT COUNT(*) as total FROM restaurants WHERE status = "active"'
  );

  // Get total bookings
  const [bookingCount] = await pool.query('SELECT COUNT(*) as total FROM bookings');

  // Get pending bookings
  const [pendingCount] = await pool.query(
    'SELECT COUNT(*) as total FROM bookings WHERE status = "pending"'
  );

  // Get confirmed bookings
  const [confirmedCount] = await pool.query(
    'SELECT COUNT(*) as total FROM bookings WHERE status = "confirmed"'
  );

  // Get cancelled bookings
  const [cancelledCount] = await pool.query(
    'SELECT COUNT(*) as total FROM bookings WHERE status = "cancelled"'
  );

  // Get total users
  const [userCount] = await pool.query('SELECT COUNT(*) as total FROM users');

  // Get today's bookings
  const [todayCount] = await pool.query(
    'SELECT COUNT(*) as total FROM bookings WHERE booking_date = CURDATE()'
  );

  return {
    total_restaurants: restaurantCount[0].total,
    total_bookings: bookingCount[0].total,
    pending_bookings: pendingCount[0].total,
    confirmed_bookings: confirmedCount[0].total,
    cancelled_bookings: cancelledCount[0].total,
    total_users: userCount[0].total,
    today_bookings: todayCount[0].total
  };
};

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

