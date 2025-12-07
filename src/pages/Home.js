import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import hero_image from "../components/images/pet-dog.png";

const Home = () => {
  const services = [
    {
      title: 'Pet Walking',
      description: 'Daily exercise and walks for your pets',
      icon: '🚶‍♂️'
    },
    {
      title: 'Pet Grooming',
      description: 'Professional grooming and spa services',
      icon: '✂️'
    },
    {
      title: 'Veterinary Care',
      description: 'Regular checkups and health monitoring',
      icon: '🏥'
    },
    {
      title: 'Pet Training',
      description: 'Obedience training and behavior correction',
      icon: '🎓'
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to PetService</h1>
          <p className="hero-subtitle">
            Your trusted partner for professional pet care services
          </p>
          <div className="hero-buttons">
            <Link to="/booknow" className="btn btn-primary">Book Now</Link>
            <Link to="/service" className="btn btn-secondary">Our Services</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={hero_image} alt="Happy Pet" />
        </div>
      </section>

      {/* Simple Services Preview */}
      <section className="services-preview">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/service" className="btn btn-outline">Learn More</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to give your pet the best care?</h2>
          <p>Join thousands of happy pet owners who trust PetService</p>
          <Link to="/booknow" className="btn btn-primary">Get Started Today</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
