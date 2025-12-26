import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navigation.css';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const isActive = (path) => location.pathname === path ? "ps-active" : "";

  return (
    <nav className="ps-navbar">
      <div className="ps-container">

        {/* Logo */}
        <Link to="/" className="ps-logo">
          <span className="ps-logo-text">PetService</span>
          <span className="ps-logo-icon">🐾</span>
        </Link>

        {/* Menu */}
        <div className={`ps-menu ${isMenuOpen ? "ps-menu-open" : ""}`}>
          <Link to="/" className={`ps-link ${isActive('/')}`}>Home</Link>

          {!isAuthenticated && (
            <Link to="/login" className={`ps-link ${isActive('/login')}`}>Login</Link>
          )}

          {isAuthenticated && (
            <>
              <Link to="/service" className={`ps-link ${isActive('/service')}`}>Services</Link>
              <Link to="/petprofile" className={`ps-link ${isActive('/petprofile')}`}>Pets</Link>
              <Link to="/subscription" className={`ps-link ${isActive('/subscription')}`}>Pricing</Link>
              <Link to="/booknow" className={`ps-link ${isActive('/booknow')}`}>Book Now</Link>

              <div className="ps-auth">
                <span className="ps-user">Welcome, {user?.username}</span>
                <button onClick={logout} className="ps-logout-btn">Logout</button>
              </div>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="ps-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className="ps-bar"></span>
          <span className="ps-bar"></span>
          <span className="ps-bar"></span>
        </div>

      </div>
    </nav>
  );
};

export default Navigation;
