import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navigation.css';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-text">PetService</span>
          <span className="logo-icon">🐾</span>
        </Link>

        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {/* Public Links */}
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            Home
          </Link>

          {/* Show login when not authenticated */}
          {!isAuthenticated && (
            <Link to="/login" className={`nav-link ${isActive('/login')}`}>
              Login
            </Link>
          )}

          {/* Show these links only when logged in */}
          {isAuthenticated && (
            <>
              <Link to="/service" className={`nav-link ${isActive('/service')}`}>
                Services
              </Link>
              <Link to="/petprofile" className={`nav-link ${isActive('/petprofile')}`}>
                Pets
              </Link>
              <Link to="/subscription" className={`nav-link ${isActive('/subscription')}`}>
                Pricing
              </Link>
              <Link to="/booknow" className={`nav-link ${isActive('/booknow')}`}>
                Book Now
              </Link>
              <div className="nav-auth">
                <span className="nav-user">Welcome, {user?.username}!</span>
                <button onClick={handleLogout} className="nav-link logout-btn">
                  Logout
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="nav-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
