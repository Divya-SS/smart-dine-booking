// Restaurant List Component - Grid of restaurants with pagination
import { useState, useEffect } from 'react';
import RestaurantCard from './RestaurantCard';
import FilterBar from './FilterBar';
import Loader from '../common/Loader';
import * as restaurantService from '../../services/restaurantService';
import { toast } from 'react-toastify';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 9,
    totalPages: 0
  });
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    cuisine: ''
  });
  const [loading, setLoading] = useState(true);

  // Fetch restaurants when filters or page changes
  useEffect(() => {
    fetchRestaurants();
  }, [filters, pagination.page]);

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const response = await restaurantService.getAllRestaurants({
        ...filters,
        page: pagination.page,
        limit: pagination.limit
      });

      setRestaurants(response.data.restaurants);
      setPagination(prev => ({
        ...prev,
        ...response.data.pagination
      }));
    } catch (error) {
      toast.error('Failed to load restaurants');
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle filter change
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to page 1 when filters change
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading && restaurants.length === 0) {
    return <Loader fullScreen />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Explore Restaurants</h1>

      {/* Filters */}
      <FilterBar onFilterChange={handleFilterChange} initialFilters={filters} />

      {/* Loading State */}
      {loading && <Loader />}

      {/* Restaurants Grid */}
      {!loading && restaurants.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2">
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              <span className="text-gray-600">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        !loading && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No restaurants found. Try adjusting your filters.</p>
          </div>
        )
      )}
    </div>
  );
};

export default RestaurantList;

