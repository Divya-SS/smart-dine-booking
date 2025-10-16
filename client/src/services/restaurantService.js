// Restaurant Service - API calls for restaurants
import api from './api';

// Get all restaurants with filters
export const getAllRestaurants = async (filters = {}) => {
  const params = new URLSearchParams();
  
  if (filters.location) params.append('location', filters.location);
  if (filters.cuisine) params.append('cuisine', filters.cuisine);
  if (filters.search) params.append('search', filters.search);
  if (filters.page) params.append('page', filters.page);
  if (filters.limit) params.append('limit', filters.limit);

  const response = await api.get(`/restaurants?${params.toString()}`);
  return response.data;
};

// Get restaurant by ID
export const getRestaurantById = async (id) => {
  const response = await api.get(`/restaurants/${id}`);
  return response.data;
};

// Get available time slots
export const getTimeSlots = async (restaurantId, date) => {
  const response = await api.get(`/restaurants/${restaurantId}/slots?date=${date}`);
  return response.data;
};

// Get cuisines list
export const getCuisines = async () => {
  const response = await api.get('/restaurants/cuisines');
  return response.data;
};

// Get locations list
export const getLocations = async () => {
  const response = await api.get('/restaurants/locations');
  return response.data;
};

