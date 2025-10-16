// Booking Service - Business logic for bookings
const { pool } = require('../../config/database');

// Check table availability for a specific date and time
const checkAvailability = async (restaurantId, bookingDate, bookingTime, numGuests) => {
  // Get all tables for the restaurant with sufficient capacity
  const [tables] = await pool.query(
    `SELECT id, table_number, capacity, status 
     FROM tables 
     WHERE restaurant_id = ? AND capacity >= ? AND status = 'available'`,
    [restaurantId, numGuests]
  );

  if (tables.length === 0) {
    return { available: false, tables: [] };
  }

  // Check which tables are not already booked at this time
  const tableIds = tables.map(t => t.id);
  const [bookedTables] = await pool.query(
    `SELECT table_id 
     FROM bookings 
     WHERE restaurant_id = ? 
       AND booking_date = ? 
       AND booking_time = ? 
       AND table_id IN (?) 
       AND status IN ('pending', 'confirmed')`,
    [restaurantId, bookingDate, bookingTime, tableIds]
  );

  const bookedTableIds = bookedTables.map(bt => bt.table_id);
  const availableTables = tables.filter(t => !bookedTableIds.includes(t.id));

  return {
    available: availableTables.length > 0,
    tables: availableTables
  };
};

// Create a new booking
const createBooking = async (bookingData) => {
  const { userId, restaurantId, tableId, bookingDate, bookingTime, numGuests, specialRequests } = bookingData;

  // Verify restaurant exists and is active
  const [restaurants] = await pool.query(
    'SELECT id FROM restaurants WHERE id = ? AND status = "active"',
    [restaurantId]
  );

  if (restaurants.length === 0) {
    throw new Error('Restaurant not found or inactive');
  }

  // Verify table exists and belongs to this restaurant
  const [tables] = await pool.query(
    'SELECT id, capacity FROM tables WHERE id = ? AND restaurant_id = ?',
    [tableId, restaurantId]
  );

  if (tables.length === 0) {
    throw new Error('Table not found or does not belong to this restaurant');
  }

  if (tables[0].capacity < numGuests) {
    throw new Error('Table capacity is insufficient for the number of guests');
  }

  // Check if table is available at this time
  const availability = await checkAvailability(restaurantId, bookingDate, bookingTime, numGuests);
  
  if (!availability.available || !availability.tables.find(t => t.id === tableId)) {
    throw new Error('Table is not available at this time');
  }

  // Create booking
  const [result] = await pool.query(
    `INSERT INTO bookings (user_id, restaurant_id, table_id, booking_date, booking_time, num_guests, status, special_requests)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [userId, restaurantId, tableId, bookingDate, bookingTime, numGuests, 'pending', specialRequests || null]
  );

  // Get created booking with restaurant and table details
  const booking = await getBookingById(result.insertId);

  return booking;
};

// Get booking by ID
const getBookingById = async (bookingId) => {
  const [bookings] = await pool.query(
    `SELECT 
       b.id, b.booking_date, b.booking_time, b.num_guests, b.status, b.special_requests, b.created_at,
       u.name as user_name, u.email as user_email, u.phone as user_phone,
       r.id as restaurant_id, r.name as restaurant_name, r.location as restaurant_location, 
       r.address as restaurant_address, r.phone as restaurant_phone, r.image_url as restaurant_image,
       t.table_number, t.capacity as table_capacity
     FROM bookings b
     JOIN users u ON b.user_id = u.id
     JOIN restaurants r ON b.restaurant_id = r.id
     JOIN tables t ON b.table_id = t.id
     WHERE b.id = ?`,
    [bookingId]
  );

  if (bookings.length === 0) {
    throw new Error('Booking not found');
  }

  const booking = bookings[0];

  // Format response
  return {
    id: booking.id,
    user: {
      name: booking.user_name,
      email: booking.user_email,
      phone: booking.user_phone
    },
    restaurant: {
      id: booking.restaurant_id,
      name: booking.restaurant_name,
      location: booking.restaurant_location,
      address: booking.restaurant_address,
      phone: booking.restaurant_phone,
      image_url: booking.restaurant_image
    },
    table: {
      table_number: booking.table_number,
      capacity: booking.table_capacity
    },
    booking_date: booking.booking_date,
    booking_time: booking.booking_time,
    num_guests: booking.num_guests,
    status: booking.status,
    special_requests: booking.special_requests,
    created_at: booking.created_at
  };
};

// Get user bookings with filters
const getUserBookings = async (userId, filters = {}) => {
  const { status, page = 1, limit = 10 } = filters;
  
  const offset = (page - 1) * limit;
  
  // Build WHERE clause
  const conditions = ['b.user_id = ?'];
  const params = [userId];

  if (status) {
    conditions.push('b.status = ?');
    params.push(status);
  }

  const whereClause = conditions.join(' AND ');

  // Get total count
  const [countResult] = await pool.query(
    `SELECT COUNT(*) as total FROM bookings b WHERE ${whereClause}`,
    params
  );
  const total = countResult[0].total;

  // Get bookings
  const [bookings] = await pool.query(
    `SELECT 
       b.id, b.booking_date, b.booking_time, b.num_guests, b.status, b.special_requests, b.created_at,
       r.id as restaurant_id, r.name as restaurant_name, r.location as restaurant_location, r.image_url as restaurant_image,
       t.table_number, t.capacity as table_capacity
     FROM bookings b
     JOIN restaurants r ON b.restaurant_id = r.id
     JOIN tables t ON b.table_id = t.id
     WHERE ${whereClause}
     ORDER BY b.booking_date DESC, b.booking_time DESC
     LIMIT ? OFFSET ?`,
    [...params, parseInt(limit), parseInt(offset)]
  );

  // Format bookings
  const formattedBookings = bookings.map(booking => ({
    id: booking.id,
    restaurant: {
      id: booking.restaurant_id,
      name: booking.restaurant_name,
      location: booking.restaurant_location,
      image_url: booking.restaurant_image
    },
    table: {
      table_number: booking.table_number,
      capacity: booking.table_capacity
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

// Cancel a booking
const cancelBooking = async (bookingId, userId) => {
  // Check if booking exists and belongs to user
  const [bookings] = await pool.query(
    'SELECT id, status, user_id FROM bookings WHERE id = ?',
    [bookingId]
  );

  if (bookings.length === 0) {
    throw new Error('Booking not found');
  }

  const booking = bookings[0];

  if (booking.user_id !== userId) {
    throw new Error('Unauthorized to cancel this booking');
  }

  if (booking.status === 'cancelled') {
    throw new Error('Booking is already cancelled');
  }

  if (booking.status === 'completed') {
    throw new Error('Cannot cancel completed booking');
  }

  // Update booking status
  await pool.query(
    'UPDATE bookings SET status = ? WHERE id = ?',
    ['cancelled', bookingId]
  );

  return {
    id: bookingId,
    status: 'cancelled'
  };
};

module.exports = {
  createBooking,
  getBookingById,
  getUserBookings,
  cancelBooking,
  checkAvailability
};

