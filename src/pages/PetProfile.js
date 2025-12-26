import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PetProfile.css';

// ✅ Importing local images correctly
import pet1 from "../components/images/su.jpg";
import pet2 from "../components/images/dog2 img.jpg";
import pet3 from "../components/images/subbi.png";
import pet4 from "../components/images/cat img.jpg";
import pet5 from "../components/images/cat2 img.jpg";

const PetProfile = () => {
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  const handleBookNow = (pet) => {
    navigate('/booknow', { 
      state: { 
        selectedPet: {
          name: pet.name,
          type: pet.type,
          breed: pet.breed,
          age: pet.age
        }
      } 
    });
  };

  // ✅ Pet data with imported images
  const pets = [
    {
      id: 1,
      name: 'Subbi',
      type: 'Dog',
      breed: 'Pomeranian',
      age: '2 years',
      image: pet1,
      description: 'Friendly and energetic, loves to play fetch!',
      available: true
    },
    {
      id: 2,
      name: 'Maxi',
      type: 'Dog',
      breed: 'Golden Retriever',
      age: '3 years',
      image: pet2,
      description: 'Gentle and affectionate, great with kids!',
      available: true
    },
    {
      id: 3,
      name: 'Simba',
      type: 'Dog',
      breed: 'Labrador',
      age: '1 year',
      image: pet3,
      description: 'Smart and elegant, perfect companion.',
      available: true
    },
    {
      id: 4,
      name: 'Luna',
      type: 'Cat',
      breed: 'Siberian',
      age: '2.5 years',
      image: pet4,
      description: 'Playful and adventurous, loves outdoor activities!',
      available: true
    },
    {
      id: 5,
      name: 'Bella',
      type: 'Cat',
      breed: 'Persian',
      age: '1.5 years',
      image: pet5,
      description: 'Elegant and intelligent, perfect for apartment living!',
      available: true
    }
  ];

  // ✅ Filtering logic
  const filteredPets = filter === 'all'
    ? pets
    : pets.filter(pet => pet.type.toLowerCase() === filter);

  return (
    <div className="pet-profile-container">
      <h2>Pet Profiles</h2>

      <div className="filter-section">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Pets
        </button>
        <button
          className={`filter-btn ${filter === 'dog' ? 'active' : ''}`}
          onClick={() => setFilter('dog')}
        >
          Dogs
        </button>
        <button
          className={`filter-btn ${filter === 'cat' ? 'active' : ''}`}
          onClick={() => setFilter('cat')}
        >
          Cats
        </button>
      </div>

      <div className="pets-grid">
        {filteredPets.map(pet => (
          <div key={pet.id} className="pet-card">
            <img src={pet.image} alt={pet.name} />
            <div className="pet-info">
              <h3>{pet.name}</h3>
              <p><strong>Type:</strong> {pet.type}</p>
              <p><strong>Breed:</strong> {pet.breed}</p>
              <p><strong>Age:</strong> {pet.age}</p>
              <p>{pet.description}</p>
              <button onClick={() => handleBookNow(pet)} className="btn">Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PetProfile;
