// Admin Service - API calls for admin operations
import api from './api';

// ========== Restaurant Management ==========

// Create restaurant
export const createRestaurant = async (restaurantData) => {
  const response = await api.post('/admin/restaurants', restaurantData);
  return response.data;
};

// Update restaurant
export const updateRestaurant = async (id, restaurantData) => {
  const response = await api.put(`/admin/restaurants/${id}`, restaurantData);
  return response.data;
};

// Delete restaurant
export const deleteRestaurant = async (id) => {
  const response = await api.delete(`/admin/restaurants/${id}`);
  return response.data;
};

// ========== Table Management ==========

// Create table
export const createTable = async (restaurantId, tableData) => {
  const response = await api.post(`/admin/restaurants/${restaurantId}/tables`, tableData);
  return response.data;
};

// Update table
export const updateTable = async (id, tableData) => {
  const response = await api.put(`/admin/tables/${id}`, tableData);
  return response.data;
};

// Delete table
export const deleteTable = async (id) => {
  const response = await api.delete(`/admin/tables/${id}`);
  return response.data;
};

// ========== Time Slot Management ==========

// Create time slots
export const createTimeSlots = async (restaurantId, slotsData) => {
  const response = await api.post(`/admin/restaurants/${restaurantId}/slots`, slotsData);
  return response.data;
};

// ========== Booking Management ==========

// Get all bookings (admin view)
export const getAllBookings = async (filters = {}) => {
  const params = new URLSearchParams();
  
  if (filters.status) params.append('status', filters.status);
  if (filters.date) params.append('date', filters.date);
  if (filters.restaurant_id) params.append('restaurant_id', filters.restaurant_id);
  if (filters.page) params.append('page', filters.page);
  if (filters.limit) params.append('limit', filters.limit);

  const response = await api.get(`/admin/bookings?${params.toString()}`);
  return response.data;
};

// Update booking status
export const updateBookingStatus = async (id, status) => {
  const response = await api.put(`/admin/bookings/${id}/status`, { status });
  return response.data;
};

// ========== Dashboard ==========

// Get dashboard statistics
export const getDashboardStats = async () => {
  const response = await api.get('/admin/dashboard/stats');
  return response.data;
};

