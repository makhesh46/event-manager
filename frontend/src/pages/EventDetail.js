import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './EventDetail.css';

const EventDetail = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingData, setBookingData] = useState({
    numberOfTickets: 1,
    notes: ''
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchEventDetail();
  }, [id]);

  const fetchEventDetail = async () => {
    try {
      const response = await api.get(`/events/${id}`);
      setEvent(response.data.event);
      setError('');
    } catch (err) {
      setError('Failed to fetch event details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setBookingLoading(true);
    setBookingMessage({ type: '', text: '' });

    try {
      const response = await api.post('/bookings', {
        eventId: id,
        numberOfTickets: bookingData.numberOfTickets,
        notes: bookingData.notes
      });

      setBookingMessage({ type: 'success', text: response.data.message });
      setBookingData({ numberOfTickets: 1, notes: '' });
      
      // Refresh event details to update available seats
      fetchEventDetail();

      setTimeout(() => {
        navigate('/my-bookings');
      }, 2000);
    } catch (err) {
      setBookingMessage({
        type: 'error',
        text: err.response?.data?.message || 'Booking failed'
      });
    } finally {
      setBookingLoading(false);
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

  if (loading) {
    return <div className="spinner"></div>;
  }

  if (error || !event) {
    return (
      <div className="container" style={{ padding: '40px 20px' }}>
        <div className="alert alert-error">{error || 'Event not found'}</div>
      </div>
    );
  }

  const availableSeats = event.maxAttendees - event.currentAttendees;
  const totalPrice = event.price * bookingData.numberOfTickets;

  return (
    <div className="event-detail-container">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-secondary back-button">
          ← Back
        </button>
        <div className="event-detail-grid">
          <div className="event-detail-main">
            {event.image && (
              <div className="event-detail-image">
                <img src={`http://localhost:5000${event.image}`} alt={event.title} />
              </div>
            )}
            
            <div className="event-detail-content">
              <div className="event-category-badge">{event.category}</div>
              <h1>{event.title}</h1>
              
              <div className="event-info-grid">
                <div className="info-item">
                  <span className="icon">📅</span>
                  <div className="info-item-content">
                    <strong>Date</strong>
                    <p>{formatDate(event.date)}</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="icon">🕐</span>
                  <div className="info-item-content">
                    <strong>Time</strong>
                    <p>{event.time}</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="icon">📍</span>
                  <div className="info-item-content">
                    <strong>Location</strong>
                    <p>{event.location}</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="icon">⏱️</span>
                  <div className="info-item-content">
                    <strong>Duration</strong>
                    <p>{event.duration || 'TBA'}</p>
                  </div>
                </div>
              </div>

              <div className="event-description">
                <h2>About This Event</h2>
                <p>{event.description}</p>
              </div>
            </div>
          </div>

          <div className="booking-sidebar">
            <div className="booking-card">
              <div className="price-section">
                <h3>Ticket Price</h3>
                <div className="price">${event.price}</div>
              </div>

              <div className="seats-info">
                <p><strong>{availableSeats}</strong> seats available</p>
                <p className="total-seats">out of {event.maxAttendees} total</p>
              </div>

              {availableSeats > 0 && event.status === 'upcoming' ? (
                <form onSubmit={handleBooking}>
                  <div className="form-group">
                    <label>Number of Tickets</label>
                    <input
                      type="number"
                      min="1"
                      max={availableSeats}
                      value={bookingData.numberOfTickets}
                      onChange={(e) => setBookingData({
                        ...bookingData,
                        numberOfTickets: parseInt(e.target.value)
                      })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Notes (Optional)</label>
                    <textarea
                      rows="3"
                      value={bookingData.notes}
                      onChange={(e) => setBookingData({
                        ...bookingData,
                        notes: e.target.value
                      })}
                      placeholder="Any special requests?"
                    />
                  </div>

                  <div className="total-price">
                    <span>Total Price:</span>
                    <strong>${totalPrice}</strong>
                  </div>

                  {bookingMessage.text && (
                    <div className={`alert alert-${bookingMessage.type === 'success' ? 'success' : 'error'}`}>
                      {bookingMessage.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    disabled={bookingLoading}
                  >
                    {bookingLoading ? 'Booking...' : 'Book Now'}
                  </button>
                </form>
              ) : (
                <div className="alert alert-info">
                  {event.status !== 'upcoming' ? 'Event is not available for booking' : 'No seats available'}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
