import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './MyBookings.css';

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelMessage, setCancelMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings/my-bookings');
      setBookings(response.data.bookings);
      setError('');
    } catch (err) {
      setError('Failed to fetch bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      const response = await api.put(`/bookings/${bookingId}/cancel`);
      setCancelMessage({ type: 'success', text: response.data.message });
      fetchBookings(); // Refresh bookings list
      
      setTimeout(() => {
        setCancelMessage({ type: '', text: '' });
      }, 3000);
    } catch (err) {
      setCancelMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to cancel booking'
      });
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date TBA';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'confirmed':
        return 'badge-success';
      case 'pending':
        return 'badge-warning';
      case 'cancelled':
        return 'badge-danger';
      default:
        return 'badge-secondary';
    }
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="my-bookings-container">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-secondary back-button">
          ← Back
        </button>
        <h1>My Bookings</h1>

        {error && <div className="alert alert-error">{error}</div>}
        {cancelMessage.text && (
          <div className={`alert alert-${cancelMessage.type === 'success' ? 'success' : 'error'}`}>
            {cancelMessage.text}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎫</div>
            <h2>No Bookings Yet</h2>
            <p>You haven't booked any events yet. Start exploring!</p>
            <Link to="/events" className="btn btn-primary">
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header">
                  <div>
                    <h3>{booking.event.title}</h3>
                    <span className={`badge ${getStatusBadgeClass(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>
                  {booking.event.image && (
                    <div className="booking-image">
                      <img src={`http://localhost:5000${booking.event.image}`} alt={booking.event.title} />
                    </div>
                  )}
                </div>

                <div className="booking-details">
                  <div className="detail-row">
                    <span className="label">Category:</span>
                    <span>{booking.event.category}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Date:</span>
                    <span>{formatDate(booking.event.date)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Time:</span>
                    <span>{booking.event.time}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Location:</span>
                    <span>{booking.event.location}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Number of Tickets:</span>
                    <span>{booking.numberOfTickets}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Total Amount:</span>
                    <span className="amount">${booking.totalAmount}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Payment Status:</span>
                    <span className={`badge ${booking.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                      {booking.paymentStatus}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Booking Date:</span>
                    <span>{formatDate(booking.bookingDate)}</span>
                  </div>
                  {booking.notes && (
                    <div className="detail-row">
                      <span className="label">Notes:</span>
                      <span>{booking.notes}</span>
                    </div>
                  )}
                </div>

                <div className="booking-actions">
                  <Link to={`/events/${booking.event._id}`} className="btn btn-secondary">
                    View Event
                  </Link>
                  {booking.status !== 'cancelled' && (
                    <button
                      onClick={() => handleCancelBooking(booking._id)}
                      className="btn btn-danger"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
