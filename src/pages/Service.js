import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Service.css';

const services = [
  { name: 'Pet Walking', description: 'Daily or weekly exercise for your pet.' },
  { name: 'Pet Grooming', description: 'Bathing, hair trimming, nail clipping.' },
  { name: 'Veterinary Checkup', description: 'Routine health assessments.' },
  { name: 'Pet Training', description: 'Obedience and behavioral training.' },
  { name: 'Pet Sitting', description: 'In-home pet care while you are away.' },
  { name: 'Pet Photography', description: 'Professional photo sessions for your pet.' }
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
