import React, { useState } from 'react';
import axios from 'axios';
import './AddPet.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AddPet = () => {
  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    age: '',
    weight: '',
    gender: 'unknown',
    species: 'dog',
    color: '',
    specialInstructions: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login to add a pet');
        setLoading(false);
        return;
      }

      const response = await axios.post(`${API_BASE_URL}/pets`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log('Pet added successfully:', response.data);
      setSuccess('🎉 Pet added successfully!');
      
      // Reset form
      setFormData({
        name: '',
        breed: '',
        age: '',
        weight: '',
        gender: 'unknown',
        species: 'dog',
        color: '',
        specialInstructions: ''
      });
    } catch (error) {
      console.error('Error adding pet:', error.response?.data || error.message);
      const errorMessage = error.response?.data?.message || 'Failed to add pet. Please try again.';
      setError(`❌ ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-pet-container">
      <h2 className="add-pet-title">🐾 Add Your Pet</h2>
      
      {error && (
        <div className="error-message" style={{ color: 'red', marginBottom: '20px', padding: '10px', border: '1px solid #ff6b6b', borderRadius: '5px' }}>
          {error}
        </div>
      )}

      {success && (
        <div className="success-message" style={{ color: 'green', marginBottom: '20px', padding: '10px', border: '1px solid #51cf66', borderRadius: '5px' }}>
          {success}
        </div>
      )}

      <form className="add-pet-form" onSubmit={handleSubmit}>
        
        <label>
          Pet Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your pet's name"
            required
            disabled={loading}
          />
        </label>

        <label>
          Species:
          <select
            name="species"
            value={formData.species}
            onChange={handleChange}
            required
            disabled={loading}
          >
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="bird">Bird</option>
            <option value="rabbit">Rabbit</option>
            <option value="other">Other</option>
          </select>
        </label>

        <label>
          Breed:
          <input
            type="text"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            placeholder="Enter breed (e.g., Golden Retriever)"
            required
            disabled={loading}
          />
        </label>

        <label>
          Age (years):
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter age in years"
            min="0"
            max="30"
            required
            disabled={loading}
          />
        </label>

        <label>
          Weight (kg):
          <input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="Enter weight in kg (optional)"
            min="0"
            step="0.1"
            disabled={loading}
          />
        </label>

        <label>
          Gender:
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="unknown">Unknown</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>

        <label>
          Color:
          <input
            type="text"
            name="color"
            value={formData.color}
            onChange={handleChange}
            placeholder="Enter color (optional)"
            disabled={loading}
          />
        </label>

        <label>
          Special Instructions:
          <textarea
            name="specialInstructions"
            value={formData.specialInstructions}
            onChange={handleChange}
            placeholder="Any special care instructions or notes..."
            disabled={loading}
          />
        </label>

        <button type="submit" className="add-pet-btn" disabled={loading}>
          {loading ? 'Adding Pet...' : 'Add Pet'}
        </button>
      </form>
    </div>
  );
};

export default AddPet;
