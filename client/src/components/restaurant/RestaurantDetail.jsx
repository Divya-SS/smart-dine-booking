// Restaurant Detail Component - Full restaurant details with booking
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from '../common/Loader';
import BookingForm from '../booking/BookingForm';
import * as restaurantService from '../../services/restaurantService';
import { toast } from 'react-toastify';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    fetchRestaurantDetails();
  }, [id]);

  const fetchRestaurantDetails = async () => {
    setLoading(true);
    try {
      const response = await restaurantService.getRestaurantById(id);
      setRestaurant(response.data);
    } catch (error) {
      toast.error('Failed to load restaurant details');
      console.error('Error fetching restaurant:', error);
      navigate('/restaurants');
    } finally {
      setLoading(false);
    }
  };

  const handleBookTable = () => {
    if (!isAuthenticated()) {
      toast.info('Please login to book a table');
      navigate('/login');
      return;
    }
    setShowBookingForm(true);
  };

  const handleBookingSuccess = () => {
    setShowBookingForm(false);
    toast.success('Booking created successfully!');
    navigate('/profile');
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  if (!restaurant) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Restaurant Header */}
      <div className="card mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="overflow-hidden rounded-lg">
            <img
              src={restaurant.image_url || 'https://via.placeholder.com/600x400?text=No+Image'}
              alt={restaurant.name}
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Details */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{restaurant.name}</h1>
            
            <div className="flex items-center mb-4">
              <span className="bg-primary-100 text-primary-800 px-4 py-1 rounded-full text-sm font-semibold">
                {restaurant.cuisine}
              </span>
            </div>

            <p className="text-gray-600 mb-6">{restaurant.description}</p>

            {/* Location */}
            <div className="flex items-start mb-4">
              <svg className="w-5 h-5 text-gray-500 mr-2 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <p className="font-semibold text-gray-900">{restaurant.location}</p>
                <p className="text-gray-600 text-sm">{restaurant.address}</p>
              </div>
            </div>

            {/* Contact */}
            {restaurant.phone && (
              <div className="flex items-center mb-4">
                <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-700">{restaurant.phone}</span>
              </div>
            )}

            {/* Opening Hours */}
            {restaurant.opening_time && restaurant.closing_time && (
              <div className="flex items-center mb-6">
                <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">
                  {restaurant.opening_time.substring(0, 5)} - {restaurant.closing_time.substring(0, 5)}
                </span>
              </div>
            )}

            {/* Book Button */}
            <button
              onClick={handleBookTable}
              className="btn-primary w-full"
            >
              Book a Table
            </button>
          </div>
        </div>
      </div>

      {/* Available Tables */}
      {restaurant.tables && restaurant.tables.length > 0 && (
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Available Tables</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {restaurant.tables.map((table) => (
              <div key={table.id} className="border border-gray-300 rounded-lg p-4 text-center">
                <p className="font-semibold text-gray-900">{table.table_number}</p>
                <p className="text-sm text-gray-600">Seats: {table.capacity}</p>
                <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                  table.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {table.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Book a Table</h2>
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <BookingForm
                restaurant={restaurant}
                onSuccess={handleBookingSuccess}
                onCancel={() => setShowBookingForm(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantDetail;

