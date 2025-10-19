// Booking Form Component - Date/time picker, guest count, special requests
import { useState, useEffect } from 'react';
import { formatDate, getTodayDate, validateFutureDate, validateNumber } from '../../utils/validation';
import * as bookingService from '../../services/bookingService';
import * as restaurantService from '../../services/restaurantService';
import { toast } from 'react-toastify';

const BookingForm = ({ restaurant, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    booking_date: getTodayDate(),
    booking_time: '',
    num_guests: 2,
    table_id: '',
    special_requests: ''
  });

  const [availableTables, setAvailableTables] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [checkingAvailability, setCheckingAvailability] = useState(false);

  // Fetch time slots when date changes
  useEffect(() => {
    if (formData.booking_date) {
      fetchTimeSlots();
    }
  }, [formData.booking_date]);

  // Check availability when date, time, and guests change
  useEffect(() => {
    if (formData.booking_date && formData.booking_time && formData.num_guests) {
      checkTableAvailability();
    }
  }, [formData.booking_date, formData.booking_time, formData.num_guests]);

  const fetchTimeSlots = () => {
    // Generate time slots from 10:00 AM to 10:00 PM in 30-minute intervals
    const slots = [];
    for (let hour = 10; hour <= 22; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        if (hour === 22 && minute > 0) break; // Stop at 10:00 PM
        
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:00`;
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
        const displayMinute = minute.toString().padStart(2, '0');
        const displayTime = `${displayHour}:${displayMinute} ${period}`;
        
        slots.push({
          id: `${hour}-${minute}`,
          time: timeString,
          display: displayTime,
          available_tables: 10
        });
      }
    }
    setTimeSlots(slots);
  };

  const checkTableAvailability = async () => {
    setCheckingAvailability(true);
    try {
      const response = await bookingService.checkAvailability({
        restaurant_id: restaurant.id,
        booking_date: formData.booking_date,
        booking_time: formData.booking_time,
        num_guests: formData.num_guests
      });

      setAvailableTables(response.data.tables);
      
      if (response.data.tables.length > 0 && !formData.table_id) {
        // Auto-select first available table
        setFormData(prev => ({
          ...prev,
          table_id: response.data.tables[0].id
        }));
      }
    } catch (error) {
      console.error('Error checking availability:', error);
      setAvailableTables([]);
    } finally {
      setCheckingAvailability(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user changes field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.booking_date) {
      newErrors.booking_date = 'Booking date is required';
    } else if (!validateFutureDate(formData.booking_date)) {
      newErrors.booking_date = 'Please select a current or future date';
    }

    if (!formData.booking_time) {
      newErrors.booking_time = 'Booking time is required';
    }

    if (!validateNumber(formData.num_guests, 1, 20)) {
      newErrors.num_guests = 'Number of guests must be between 1 and 20';
    }

    if (!formData.table_id) {
      newErrors.table_id = 'Please select a table';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await bookingService.createBooking({
        restaurant_id: restaurant.id,
        ...formData
      });

      onSuccess();
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create booking';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Date Selection */}
      <div>
        <label htmlFor="booking_date" className="block text-sm font-medium text-gray-700 mb-1">
          Booking Date *
        </label>
        <input
          id="booking_date"
          name="booking_date"
          type="date"
          min={getTodayDate()}
          className={`input-field ${errors.booking_date ? 'border-red-500' : ''}`}
          value={formData.booking_date}
          onChange={handleChange}
        />
        {errors.booking_date && (
          <p className="mt-1 text-sm text-red-600">{errors.booking_date}</p>
        )}
      </div>

      {/* Time Selection */}
      <div>
        <label htmlFor="booking_time" className="block text-sm font-medium text-gray-700 mb-1">
          Booking Time *
        </label>
        <select
          id="booking_time"
          name="booking_time"
          className={`input-field ${errors.booking_time ? 'border-red-500' : ''}`}
          value={formData.booking_time}
          onChange={handleChange}
        >
          <option value="">Select time</option>
          {timeSlots.map((slot) => (
            <option key={slot.id} value={slot.time}>
              {slot.display || slot.time.substring(0, 5)} {slot.available_tables > 0 ? `(${slot.available_tables} tables available)` : '(Full)'}
            </option>
          ))}
        </select>
        {errors.booking_time && (
          <p className="mt-1 text-sm text-red-600">{errors.booking_time}</p>
        )}
      </div>

      {/* Number of Guests */}
      <div>
        <label htmlFor="num_guests" className="block text-sm font-medium text-gray-700 mb-1">
          Number of Guests *
        </label>
        <input
          id="num_guests"
          name="num_guests"
          type="number"
          min="1"
          max="20"
          className={`input-field ${errors.num_guests ? 'border-red-500' : ''}`}
          value={formData.num_guests}
          onChange={handleChange}
        />
        {errors.num_guests && (
          <p className="mt-1 text-sm text-red-600">{errors.num_guests}</p>
        )}
      </div>

      {/* Table Selection */}
      <div>
        <label htmlFor="table_id" className="block text-sm font-medium text-gray-700 mb-1">
          Select Table *
        </label>
        {checkingAvailability ? (
          <p className="text-sm text-gray-600">Checking availability...</p>
        ) : availableTables.length > 0 ? (
          <select
            id="table_id"
            name="table_id"
            className={`input-field ${errors.table_id ? 'border-red-500' : ''}`}
            value={formData.table_id}
            onChange={handleChange}
          >
            <option value="">Select a table</option>
            {availableTables.map((table) => (
              <option key={table.id} value={table.id}>
                {table.table_number} (Capacity: {table.capacity} guests)
              </option>
            ))}
          </select>
        ) : formData.booking_time ? (
          <p className="text-sm text-red-600">No tables available for selected date, time, and guest count</p>
        ) : (
          <p className="text-sm text-gray-600">Please select date and time to view available tables</p>
        )}
        {errors.table_id && (
          <p className="mt-1 text-sm text-red-600">{errors.table_id}</p>
        )}
      </div>

      {/* Special Requests */}
      <div>
        <label htmlFor="special_requests" className="block text-sm font-medium text-gray-700 mb-1">
          Special Requests (Optional)
        </label>
        <textarea
          id="special_requests"
          name="special_requests"
          rows="3"
          className="input-field"
          placeholder="E.g., window seat, high chair, dietary restrictions..."
          value={formData.special_requests}
          onChange={handleChange}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary flex-1"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading || availableTables.length === 0}
          className="btn-primary flex-1"
        >
          {loading ? 'Creating Booking...' : 'Confirm Booking'}
        </button>
      </div>
    </form>
  );
};

export default BookingForm;