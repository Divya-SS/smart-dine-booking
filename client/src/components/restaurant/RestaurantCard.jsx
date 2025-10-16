// Restaurant Card Component - Restaurant card with image and details
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurants/${restaurant.id}`} className="card hover:shadow-lg transition-shadow duration-300">
      {/* Restaurant Image */}
      <div className="relative h-48 w-full overflow-hidden rounded-t-lg -mt-6 -mx-6">
        <img
          src={restaurant.image_url || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {restaurant.cuisine}
        </div>
      </div>

      {/* Restaurant Details */}
      <div className="mt-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{restaurant.name}</h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {restaurant.description}
        </p>

        {/* Location */}
        <div className="flex items-center text-gray-500 text-sm mb-2">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{restaurant.location}</span>
        </div>

        {/* Opening Hours */}
        {restaurant.opening_time && restaurant.closing_time && (
          <div className="flex items-center text-gray-500 text-sm mb-3">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{restaurant.opening_time.substring(0, 5)} - {restaurant.closing_time.substring(0, 5)}</span>
          </div>
        )}

        {/* Book Button */}
        <button className="btn-primary w-full mt-2">
          Book Table
        </button>
      </div>
    </Link>
  );
};

export default RestaurantCard;

