import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './Events.css';

const Events = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: ''
  });

  useEffect(() => {
    fetchEvents();
  }, [filters]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.status) queryParams.append('status', filters.status);

      const response = await api.get(`/events?${queryParams.toString()}`);
      setEvents(response.data.events);
      setError('');
    } catch (err) {
      setError('Failed to fetch events');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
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

  return (
    <div className="events-container">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-secondary back-button">
          ← Back
        </button>
        <h1>Browse Events</h1>
        <p>Discover amazing events happening around you</p>

        <div className="filters">
          <input
            type="text"
            name="search"
            placeholder="Search events..."
            value={filters.search}
            onChange={handleFilterChange}
            className="search-input"
          />
          
          <select name="category" value={filters.category} onChange={handleFilterChange}>
            <option value="">All Categories</option>
            <option value="Conference">Conference</option>
            <option value="Workshop">Workshop</option>
            <option value="Seminar">Seminar</option>
            <option value="Concert">Concert</option>
            <option value="Sports">Sports</option>
            <option value="Exhibition">Exhibition</option>
            <option value="Other">Other</option>
          </select>

          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="">All Status</option>
            <option value="upcoming">Upcoming</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {events.length === 0 ? (
          <div className="no-events">
            <div className="icon">🎉</div>
            <p>No events found</p>
            <small>Try adjusting your filters or check back later for new events</small>
          </div>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <div key={event._id} className="event-card">
                {event.image && (
                  <div className="event-image">
                    <img src={`http://localhost:5000${event.image}`} alt={event.title} />
                  </div>
                )}
                <div className="event-content">
                  <div className="event-category">{event.category}</div>
                  <h3>{event.title}</h3>
                  <p className="event-description">{event.description}</p>
                  
                  <div className="event-details">
                    <div className="event-detail">
                      <span className="icon">📅</span>
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="event-detail">
                      <span className="icon">🕐</span>
                      <span>{event.time}</span>
                    </div>
                    <div className="event-detail">
                      <span className="icon">📍</span>
                      <span>{event.location}</span>
                    </div>
                    <div className="event-detail">
                      <span className="icon">💰</span>
                      <span>${event.price}</span>
                    </div>
                  </div>

                  <div className="event-footer">
                    <div className="seats-info">
                      {event.maxAttendees - event.currentAttendees > 20 ? (
                        <span className="available">
                          ✓ {event.maxAttendees - event.currentAttendees} seats available
                        </span>
                      ) : event.maxAttendees - event.currentAttendees > 0 ? (
                        <span className="limited">
                          ⚠ Only {event.maxAttendees - event.currentAttendees} left!
                        </span>
                      ) : (
                        <span className="sold-out">✗ Sold Out</span>
                      )}
                    </div>
                    <Link to={`/events/${event._id}`} className="btn btn-primary">
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
