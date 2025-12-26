import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Service.css';

const services = [
  { name: 'Pet Grooming', price: 800, description: 'Bathing, hair trimming, nail clipping' },
  { name: 'Veterinary Checkup', price: 950, description: 'Routine health assessments' },
  { name: 'Pet Training', price: 700, description: 'Obedience and behavioral training' },
  { name: 'Pet Sitting', price: 600, description: 'In-home pet care while you are away' },
  { name: 'Pet Photography', price: 900, description: 'Professional photo sessions for your pet' },
  { name: 'Pet Walking', price: 400, description: 'Daily walks and exercise for your pet' },
  { name: 'Dental Cleaning', price: 850, description: 'Professional dental cleaning and checkup' },
  { name: 'Pet Spa Treatment', price: 750, description: 'Relaxing spa treatments and massages' },
  { name: 'Vaccination Service', price: 500, description: 'Complete vaccination packages' },
  { name: 'Emergency Care', price: 950, description: '24/7 emergency medical services' }
];

const Service = () => {
  const navigate = useNavigate();

  const handleServiceClick = (serviceName) => {
    navigate('/booknow', { state: { selectedService: serviceName } });
  };

  return (
    <div className="service-section">
      <h2>Our Services</h2>
      <div className="service-list">
        {services.map((service, i) => (
          <div 
            className="service-box clickable" 
            key={i}
            onClick={() => handleServiceClick(service.name)}
          >
            <h3>{service.name}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
