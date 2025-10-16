// Restaurant Management Component - CRUD interface for restaurants
import { useState, useEffect } from 'react';
import * as restaurantService from '../../services/restaurantService';
import * as adminService from '../../services/adminService';
import Loader from '../common/Loader';
import { toast } from 'react-toastify';

const RestaurantManagement = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    cuisine: '',
    location: '',
    address: '',
    phone: '',
    email: '',
    image_url: '',
    opening_time: '',
    closing_time: ''
  });

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const response = await restaurantService.getAllRestaurants({ limit: 100 });
      setRestaurants(response.data.restaurants);
    } catch (error) {
      toast.error('Failed to load restaurants');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingRestaurant) {
        await adminService.updateRestaurant(editingRestaurant.id, formData);
        toast.success('Restaurant updated successfully');
      } else {
        await adminService.createRestaurant(formData);
        toast.success('Restaurant created successfully');
      }
      
      resetForm();
      fetchRestaurants();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (restaurant) => {
    setEditingRestaurant(restaurant);
    setFormData({
      name: restaurant.name || '',
      description: restaurant.description || '',
      cuisine: restaurant.cuisine || '',
      location: restaurant.location || '',
      address: restaurant.address || '',
      phone: restaurant.phone || '',
      email: restaurant.email || '',
      image_url: restaurant.image_url || '',
      opening_time: restaurant.opening_time?.substring(0, 5) || '',
      closing_time: restaurant.closing_time?.substring(0, 5) || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this restaurant?')) {
      return;
    }

    try {
      await adminService.deleteRestaurant(id);
      toast.success('Restaurant deleted successfully');
      fetchRestaurants();
    } catch (error) {
      toast.error('Failed to delete restaurant');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      cuisine: '',
      location: '',
      address: '',
      phone: '',
      email: '',
      image_url: '',
      opening_time: '',
      closing_time: ''
    });
    setEditingRestaurant(null);
    setShowForm(false);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Restaurant Management</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : 'Add Restaurant'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card mb-6">
          <h3 className="text-xl font-bold mb-4">
            {editingRestaurant ? 'Edit Restaurant' : 'Add New Restaurant'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input name="name" value={formData.name} onChange={handleInputChange} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cuisine</label>
              <input name="cuisine" value={formData.cuisine} onChange={handleInputChange} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
              <input name="location" value={formData.location} onChange={handleInputChange} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input name="phone" value={formData.phone} onChange={handleInputChange} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input name="email" type="email" value={formData.email} onChange={handleInputChange} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input name="image_url" value={formData.image_url} onChange={handleInputChange} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Opening Time</label>
              <input name="opening_time" type="time" value={formData.opening_time} onChange={handleInputChange} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Closing Time</label>
              <input name="closing_time" type="time" value={formData.closing_time} onChange={handleInputChange} className="input-field" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <input name="address" value={formData.address} onChange={handleInputChange} className="input-field" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea name="description" value={formData.description} onChange={handleInputChange} className="input-field" rows="3" />
            </div>
            <div className="md:col-span-2 flex space-x-4">
              <button type="submit" className="btn-primary">
                {editingRestaurant ? 'Update' : 'Create'}
              </button>
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {restaurants.map(restaurant => (
          <div key={restaurant.id} className="card">
            <h3 className="text-lg font-bold mb-2">{restaurant.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{restaurant.cuisine} • {restaurant.location}</p>
            <div className="flex space-x-2 mt-4">
              <button onClick={() => handleEdit(restaurant)} className="btn-secondary flex-1 text-sm">
                Edit
              </button>
              <button onClick={() => handleDelete(restaurant.id)} className="btn-outline text-sm text-red-600 border-red-600">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantManagement;

