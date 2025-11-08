import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-container">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to Event Management System</h1>
            <p>Discover, book, and manage amazing events all in one place</p>
            <div className="hero-buttons">
              {isAuthenticated ? (
                <>
                  <Link to="/events" className="btn btn-primary btn-lg">
                    Browse Events
                  </Link>
                  <Link to="/dashboard" className="btn btn-secondary btn-lg">
                    Go to Dashboard
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/signup" className="btn btn-primary btn-lg">
                    Get Started
                  </Link>
                  <Link to="/events" className="btn btn-secondary btn-lg">
                    Browse Events
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Easy Booking</h3>
              <p>Book your favorite events with just a few clicks</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎫</div>
              <h3>Instant Confirmation</h3>
              <p>Get instant booking confirmation and e-tickets</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Payments</h3>
              <p>Your transactions are safe and secure</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Event Management</h3>
              <p>Admin panel to manage events and bookings</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of users managing their events efficiently</p>
          {!isAuthenticated && (
            <Link to="/signup" className="btn btn-primary btn-lg">
              Sign Up Now
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
