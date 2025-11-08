import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Event form state
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    category: 'Conference',
    location: '',
    date: '',
    time: '',
    duration: '',
    maxAttendees: '',
    price: '',
    status: 'upcoming'
  });
  const [eventImage, setEventImage] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    if (activeTab === 'dashboard') fetchStats();
    if (activeTab === 'events') fetchEvents();
    if (activeTab === 'bookings') fetchBookings();
    if (activeTab === 'users') fetchUsers();
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await api.get('/events/stats/overview');
      setStats(response.data.stats);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await api.get('/events');
      setEvents(response.data.events);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await api.get('/bookings');
      setBookings(response.data.bookings);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users');
      setUsers(response.data.users);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEventFormChange = (e) => {
    setEventForm({
      ...eventForm,
      [e.target.name]: e.target.value
    });
  };

  const handleEventImageChange = (e) => {
    setEventImage(e.target.files[0]);
  };

  const handleEventSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    try {
      const formData = new FormData();
      Object.keys(eventForm).forEach(key => {
        formData.append(key, eventForm[key]);
      });
      if (eventImage) {
        formData.append('image', eventImage);
      }

      if (editingEvent) {
        await api.put(`/events/${editingEvent}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage({ type: 'success', text: 'Event updated successfully!' });
      } else {
        await api.post('/events', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage({ type: 'success', text: 'Event created successfully!' });
      }

      resetEventForm();
      fetchEvents();
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to save event'
      });
    }
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event._id);
    setEventForm({
      title: event.title,
      description: event.description,
      category: event.category,
      location: event.location,
      date: event.date.split('T')[0],
      time: event.time,
      duration: event.duration,
      maxAttendees: event.maxAttendees,
      price: event.price,
      status: event.status
    });
    window.scrollTo(0, 0);
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;

    try {
      await api.delete(`/events/${eventId}`);
      setMessage({ type: 'success', text: 'Event deleted successfully!' });
      fetchEvents();
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to delete event'
      });
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await api.delete(`/users/${userId}`);
      setMessage({ type: 'success', text: 'User deleted successfully!' });
      fetchUsers();
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to delete user'
      });
    }
  };

  const resetEventForm = () => {
    setEventForm({
      title: '',
      description: '',
      category: 'Conference',
      location: '',
      date: '',
      time: '',
      duration: '',
      maxAttendees: '',
      price: '',
      status: 'upcoming'
    });
    setEventImage(null);
    setEditingEvent(null);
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

  return (
    <div className="admin-container">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-secondary back-button">
          ← Back
        </button>
        <h1>Admin Panel</h1>

        {message.text && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>
            {message.text}
          </div>
        )}

        <div className="admin-tabs">
          <button
            className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={`tab ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            Events
          </button>
          <button
            className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            Bookings
          </button>
          <button
            className={`tab ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
        </div>

        <div className="admin-content">
          {loading ? (
            <div className="spinner"></div>
          ) : (
            <>
              {activeTab === 'dashboard' && stats && (
                <div className="dashboard-section">
                  <div className="stats-grid">
                    <div className="stat-card">
                      <div className="stat-icon" style={{ background: '#e3f2fd' }}>📅</div>
                      <div className="stat-content">
                        <h3>{stats.totalEvents}</h3>
                        <p>Total Events</p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon" style={{ background: '#f3e5f5' }}>🎫</div>
                      <div className="stat-content">
                        <h3>{stats.totalBookings}</h3>
                        <p>Total Bookings</p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon" style={{ background: '#e8f5e9' }}>✅</div>
                      <div className="stat-content">
                        <h3>{stats.upcomingEvents}</h3>
                        <p>Upcoming Events</p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon" style={{ background: '#fff3e0' }}>🏁</div>
                      <div className="stat-content">
                        <h3>{stats.completedEvents}</h3>
                        <p>Completed Events</p>
                      </div>
                    </div>
                  </div>

                  <div className="card" style={{ marginTop: '30px' }}>
                    <h2>Events by Category</h2>
                    <div className="category-stats">
                      {stats.eventsByCategory.map((cat) => (
                        <div key={cat._id} className="category-item">
                          <span className="category-name">{cat._id}</span>
                          <span className="category-count">{cat.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'events' && (
                <div className="events-section">
                  <div className="card">
                    <h2>{editingEvent ? 'Edit Event' : 'Create New Event'}</h2>
                    <form onSubmit={handleEventSubmit}>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Title *</label>
                          <input
                            type="text"
                            name="title"
                            value={eventForm.title}
                            onChange={handleEventFormChange}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Category *</label>
                          <select
                            name="category"
                            value={eventForm.category}
                            onChange={handleEventFormChange}
                            required
                          >
                            <option value="Conference">Conference</option>
                            <option value="Workshop">Workshop</option>
                            <option value="Seminar">Seminar</option>
                            <option value="Concert">Concert</option>
                            <option value="Sports">Sports</option>
                            <option value="Exhibition">Exhibition</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Description *</label>
                        <textarea
                          name="description"
                          value={eventForm.description}
                          onChange={handleEventFormChange}
                          rows="4"
                          required
                        />
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Location *</label>
                          <input
                            type="text"
                            name="location"
                            value={eventForm.location}
                            onChange={handleEventFormChange}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Date *</label>
                          <input
                            type="date"
                            name="date"
                            value={eventForm.date}
                            onChange={handleEventFormChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Time *</label>
                          <input
                            type="time"
                            name="time"
                            value={eventForm.time}
                            onChange={handleEventFormChange}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Duration</label>
                          <input
                            type="text"
                            name="duration"
                            value={eventForm.duration}
                            onChange={handleEventFormChange}
                            placeholder="e.g., 2 hours"
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Max Attendees *</label>
                          <input
                            type="number"
                            name="maxAttendees"
                            value={eventForm.maxAttendees}
                            onChange={handleEventFormChange}
                            min="1"
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Price ($) *</label>
                          <input
                            type="number"
                            name="price"
                            value={eventForm.price}
                            onChange={handleEventFormChange}
                            min="0"
                            step="0.01"
                            required
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Status *</label>
                          <select
                            name="status"
                            value={eventForm.status}
                            onChange={handleEventFormChange}
                            required
                          >
                            <option value="upcoming">Upcoming</option>
                            <option value="ongoing">Ongoing</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label>Event Image</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleEventImageChange}
                          />
                        </div>
                      </div>

                      <div className="form-actions">
                        <button type="submit" className="btn btn-primary">
                          {editingEvent ? 'Update Event' : 'Create Event'}
                        </button>
                        {editingEvent && (
                          <button type="button" className="btn btn-secondary" onClick={resetEventForm}>
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  <div className="card" style={{ marginTop: '30px' }}>
                    <h2>All Events ({events.length})</h2>
                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Location</th>
                            <th>Price</th>
                            <th>Attendees</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {events.map((event) => (
                            <tr key={event._id}>
                              <td>{event.title}</td>
                              <td>{event.category}</td>
                              <td>{formatDate(event.date)}</td>
                              <td>{event.location}</td>
                              <td>${event.price}</td>
                              <td>{event.currentAttendees}/{event.maxAttendees}</td>
                              <td>
                                <span className={`badge badge-${event.status}`}>
                                  {event.status}
                                </span>
                              </td>
                              <td>
                                <button
                                  onClick={() => handleEditEvent(event)}
                                  className="btn-icon btn-edit"
                                  title="Edit"
                                >
                                  ✏️
                                </button>
                                <button
                                  onClick={() => handleDeleteEvent(event._id)}
                                  className="btn-icon btn-delete"
                                  title="Delete"
                                >
                                  🗑️
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'bookings' && (
                <div className="card">
                  <h2>All Bookings ({bookings.length})</h2>
                  <div className="table-responsive">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Event</th>
                          <th>User</th>
                          <th>Tickets</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Payment</th>
                          <th>Booking Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((booking) => (
                          <tr key={booking._id}>
                            <td>{booking.event.title}</td>
                            <td>
                              {booking.user.name}
                              <br />
                              <small>{booking.user.email}</small>
                            </td>
                            <td>{booking.numberOfTickets}</td>
                            <td>${booking.totalAmount}</td>
                            <td>
                              <span className={`badge badge-${booking.status}`}>
                                {booking.status}
                              </span>
                            </td>
                            <td>
                              <span className={`badge badge-${booking.paymentStatus}`}>
                                {booking.paymentStatus}
                              </span>
                            </td>
                            <td>{formatDate(booking.bookingDate)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'users' && (
                <div className="card">
                  <h2>All Users ({users.length})</h2>
                  <div className="table-responsive">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Phone</th>
                          <th>Status</th>
                          <th>Joined</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user) => (
                          <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                              <span className={`badge badge-${user.role}`}>
                                {user.role}
                              </span>
                            </td>
                            <td>{user.phone || 'N/A'}</td>
                            <td>
                              <span className={`badge ${user.isActive ? 'badge-success' : 'badge-danger'}`}>
                                {user.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                            <td>{formatDate(user.createdAt)}</td>
                            <td>
                              <button
                                onClick={() => handleDeleteUser(user._id)}
                                className="btn-icon btn-delete"
                                title="Delete"
                              >
                                🗑️
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
