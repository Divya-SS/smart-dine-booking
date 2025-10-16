// Booking Card Component - Booking summary card with cancel button
import { useState } from 'react';
import { formatDate, formatTime } from '../../utils/validation';
import * as bookingService from '../../services/bookingService';
import { toast } from 'react-toastify';

const BookingCard = ({ booking, onBookingCancelled }) => {
  const [cancelling, setCancelling] = useState(false);

  const handleCancelBooking = async () => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    setCancelling(true);
    try {
      await bookingService.cancelBooking(booking.id);
      toast.success('Booking cancelled successfully');
      if (onBookingCancelled) {
        onBookingCancelled(booking.id);
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to cancel booking';
      toast.error(message);
    } finally {
      setCancelling(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const canCancel = booking.status === 'pending' || booking.status === 'confirmed';

  return (
    <div className="card hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1">
            {booking.restaurant.name}
          </h3>
          <p className="text-sm text-gray-600">{booking.restaurant.location}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(booking.status)}`}>
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
      </div>

      {/* Restaurant Image */}
      {booking.restaurant.image_url && (
        <div className="mb-4 -mx-6 -mt-2">
          <img
            src={booking.restaurant.image_url}
            alt={booking.restaurant.name}
            className="w-full h-40 object-cover"
          />
        </div>
      )}

      {/* Booking Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-700">
          <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{formatDate(booking.booking_date)}</span>
        </div>

        <div className="flex items-center text-gray-700">
          <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{formatTime(booking.booking_time)}</span>
        </div>

        <div className="flex items-center text-gray-700">
          <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span>{booking.num_guests} guests</span>
        </div>

        <div className="flex items-center text-gray-700">
          <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          <span>Table {booking.table.table_number}</span>
        </div>
      </div>

      {/* Special Requests */}
      {booking.special_requests && (
        <div className="mb-4 p-3 bg-gray-50 rounded">
          <p className="text-sm font-semibold text-gray-700 mb-1">Special Requests:</p>
          <p className="text-sm text-gray-600">{booking.special_requests}</p>
        </div>
      )}

      {/* Cancel Button */}
      {canCancel && (
        <button
          onClick={handleCancelBooking}
          disabled={cancelling}
          className="btn-outline w-full text-red-600 border-red-600 hover:bg-red-50"
        >
          {cancelling ? 'Cancelling...' : 'Cancel Booking'}
        </button>
      )}
    </div>
  );
};

export default BookingCard;

