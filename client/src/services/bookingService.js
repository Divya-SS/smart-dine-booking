// Booking Service - API calls for bookings
import api from './api';

// Create new booking
export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

// Get user's bookings
export const getMyBookings = async (filters = {}) => {
  const params = new URLSearchParams();
  
  if (filters.status) params.append('status', filters.status);
  if (filters.page) params.append('page', filters.page);
  if (filters.limit) params.append('limit', filters.limit);

  const response = await api.get(`/bookings/my-bookings?${params.toString()}`);
  return response.data;
};

// Get booking by ID
export const getBookingById = async (id) => {
  const response = await api.get(`/bookings/${id}`);
  return response.data;
};

// Cancel booking
export const cancelBooking = async (id) => {
  const response = await api.put(`/bookings/${id}/cancel`);
  return response.data;
};

// Check table availability
export const checkAvailability = async (availabilityData) => {
  const response = await api.post('/bookings/check-availability', availabilityData);
  return response.data;
};

