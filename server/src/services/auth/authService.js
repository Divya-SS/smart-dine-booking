// Auth Service - Business logic for authentication
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../../config/database');
const config = require('../../config/config');

// Register a new user
const registerUser = async (userData) => {
  const { name, email, password, phone } = userData;

  // Check if user already exists
  const [existingUsers] = await pool.query(
    'SELECT id FROM users WHERE email = ?',
    [email]
  );

  if (existingUsers.length > 0) {
    throw new Error('User with this email already exists');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Insert new user
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, hashedPassword, phone || null, 'customer']
  );

  // Get created user
  const [users] = await pool.query(
    'SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?',
    [result.insertId]
  );

  return users[0];
};

// Login user
const loginUser = async (email, password) => {
  // Get user by email
  const [users] = await pool.query(
    'SELECT id, name, email, password, phone, role FROM users WHERE email = ?',
    [email]
  );

  if (users.length === 0) {
    throw new Error('Invalid email or password');
  }

  const user = users[0];

  // Verify password
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error('Invalid email or password');
  }

  // Remove password from user object
  delete user.password;

  return user;
};

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expire }
  );
};

// Get user by ID
const getUserById = async (userId) => {
  const [users] = await pool.query(
    'SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?',
    [userId]
  );

  if (users.length === 0) {
    throw new Error('User not found');
  }

  return users[0];
};

// Update user profile
const updateUserProfile = async (userId, updateData) => {
  const { name, phone } = updateData;
  
  // Build dynamic update query
  const updates = [];
  const values = [];

  if (name) {
    updates.push('name = ?');
    values.push(name);
  }

  if (phone !== undefined) {
    updates.push('phone = ?');
    values.push(phone);
  }

  if (updates.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(userId);

  await pool.query(
    `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
    values
  );

  // Return updated user
  return await getUserById(userId);
};

module.exports = {
  registerUser,
  loginUser,
  generateToken,
  getUserById,
  updateUserProfile
};

