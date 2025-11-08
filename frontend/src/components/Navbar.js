import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <h2>Event Manager</h2>
          </Link>
          
          <div className="navbar-links">
            <Link to="/">Home</Link>
            <Link to="/events">Events</Link>
            
            {isAuthenticated ? (
              <>
                {isAdmin ? (
                  <Link to="/admin">Admin Panel</Link>
                ) : (
                  <>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/my-bookings">My Bookings</Link>
                  </>
                )}
                <Link to="/profile">Profile</Link>
                <div className="user-info">
                  <span>Welcome, {user?.name}</span>
                  <button onClick={handleLogout} className="btn btn-secondary">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/signup" className="btn btn-primary">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
