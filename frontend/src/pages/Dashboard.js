import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    upcomingEvents: 0,
    myBookings: 0
  });
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [eventsRes, bookingsRes] = await Promise.all([
        api.get('/events?status=upcoming'),
        api.get('/bookings/my-bookings')
      ]);

      setStats({
        upcomingEvents: eventsRes.data.count,
        myBookings: bookingsRes.data.count
      });

      setRecentEvents(eventsRes.data.events.slice(0, 4));
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date TBA';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="dashboard-container">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-secondary back-button">
          ← Back
        </button>
        <div className="dashboard-header">
          <h1>Welcome back, {user?.name}!</h1>
          <p>Here's what's happening with your events</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#e3f2fd' }}>
              📅
            </div>
            <div className="stat-content">
              <h3>{stats.upcomingEvents}</h3>
              <p>Upcoming Events</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#f3e5f5' }}>
              🎫
            </div>
            <div className="stat-content">
              <h3>{stats.myBookings}</h3>
              <p>My Bookings</p>
            </div>
          </div>
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Upcoming Events</h2>
            <Link to="/events" className="btn btn-primary">View All</Link>
          </div>

          {recentEvents.length === 0 ? (
            <div className="empty-state">
              <p>No upcoming events at the moment</p>
              <Link to="/events" className="btn btn-primary">Browse Events</Link>
            </div>
          ) : (
            <div className="events-grid">
              {recentEvents.map((event) => (
                <div key={event._id} className="event-card">
                  {event.image && (
                    <div className="event-image">
                      <img src={`http://localhost:5000${event.image}`} alt={event.title} />
                    </div>
                  )}
                  <div className="event-content">
                    <div className="event-category">{event.category}</div>
                    <h3>{event.title}</h3>
                    <div className="event-meta">
                      <span>📅 {formatDate(event.date)}</span>
                      <span>📍 {event.location}</span>
                    </div>
                    <div className="event-footer">
                      <span className="price">${event.price}</span>
                      <Link to={`/events/${event._id}`} className="btn btn-primary btn-sm">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/events" className="action-card">
              <span className="action-icon">🔍</span>
              <h3>Browse Events</h3>
              <p>Find and book amazing events</p>
            </Link>
            <Link to="/my-bookings" className="action-card">
              <span className="action-icon">🎫</span>
              <h3>My Bookings</h3>
              <p>View your event bookings</p>
            </Link>
            <Link to="/profile" className="action-card">
              <span className="action-icon">👤</span>
              <h3>My Profile</h3>
              <p>Update your information</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
