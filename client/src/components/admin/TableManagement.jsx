// Table Management Component - CRUD interface for tables
import { useState, useEffect } from 'react';
import * as restaurantService from '../../services/restaurantService';
import * as adminService from '../../services/adminService';
import Loader from '../common/Loader';
import { toast } from 'react-toastify';

const TableManagement = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    table_number: '',
    capacity: 2
  });

  useEffect(() => {
    fetchRestaurants();
  }, []);

  useEffect(() => {
    if (selectedRestaurant) {
      fetchRestaurantDetails();
    }
  }, [selectedRestaurant]);

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const response = await restaurantService.getAllRestaurants({ limit: 100 });
      setRestaurants(response.data.restaurants);
      if (response.data.restaurants.length > 0) {
        setSelectedRestaurant(response.data.restaurants[0].id);
      }
    } catch (error) {
      toast.error('Failed to load restaurants');
    } finally {
      setLoading(false);
    }
  };

  const fetchRestaurantDetails = async () => {
    try {
      const response = await restaurantService.getRestaurantById(selectedRestaurant);
      setTables(response.data.tables || []);
    } catch (error) {
      console.error('Failed to load tables');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await adminService.createTable(selectedRestaurant, formData);
      toast.success('Table created successfully');
      setFormData({ table_number: '', capacity: 2 });
      setShowForm(false);
      fetchRestaurantDetails();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create table');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this table?')) {
      return;
    }

    try {
      await adminService.deleteTable(id);
      toast.success('Table deleted successfully');
      fetchRestaurantDetails();
    } catch (error) {
      toast.error('Failed to delete table');
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Table Management</h2>

      {/* Restaurant Selector */}
      <div className="card mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Restaurant</label>
        <select
          className="input-field max-w-md"
          value={selectedRestaurant || ''}
          onChange={(e) => setSelectedRestaurant(e.target.value)}
        >
          {restaurants.map(restaurant => (
            <option key={restaurant.id} value={restaurant.id}>
              {restaurant.name}
            </option>
          ))}
        </select>
      </div>

      {selectedRestaurant && (
        <>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Tables</h3>
            <button onClick={() => setShowForm(!showForm)} className="btn-primary">
              {showForm ? 'Cancel' : 'Add Table'}
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <div className="card mb-6">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Table Number *</label>
                  <input
                    name="table_number"
                    value={formData.table_number}
                    onChange={(e) => setFormData(prev => ({ ...prev, table_number: e.target.value }))}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Capacity *</label>
                  <input
                    name="capacity"
                    type="number"
                    min="1"
                    max="20"
                    value={formData.capacity}
                    onChange={(e) => setFormData(prev => ({ ...prev, capacity: e.target.value }))}
                    className="input-field"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="btn-primary">Create Table</button>
                </div>
              </form>
            </div>
          )}

          {/* Tables Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {tables.map(table => (
              <div key={table.id} className="card text-center">
                <p className="font-bold text-lg">{table.table_number}</p>
                <p className="text-sm text-gray-600">Seats: {table.capacity}</p>
                <p className="text-xs text-gray-500 mt-1">{table.status}</p>
                <button
                  onClick={() => handleDelete(table.id)}
                  className="mt-3 text-sm text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          {tables.length === 0 && (
            <p className="text-center text-gray-600 py-8">No tables found. Add your first table above.</p>
          )}
        </>
      )}
    </div>
  );
};

export default TableManagement;

