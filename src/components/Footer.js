import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>PetService</h3>
          <p>Your trusted partner for all pet care needs. We provide professional pet services with love and care.</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/service">Services</Link></li>
            <li><Link to="/petprofile">Pets</Link></li>
            <li><Link to="/subscription">Pricing</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Services</h3>
          <ul>
            <li>Pet Walking</li>
            <li>Pet Grooming</li>
            <li>Veterinary Care</li>
            <li>Pet Training</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📧 sandhyavaskar@gmail.com</p>
          <p>📞 8123806901</p>
          <p>📍 123 Pet Street, vidyanagar hubli</p>
          <div className="social-icons">
            <span>📘</span>
            <span>📷</span>
            <span>🐦</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 PetService. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
