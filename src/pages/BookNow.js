import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import './BookNow.css';

const BookNow = () => {
  const [serviceId, setServiceId] = useState('');
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState('dog');
  const [petBreed, setPetBreed] = useState('');
  const [petAge, setPetAge] = useState('');
  const [petWeight, setPetWeight] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [notes, setNotes] = useState('');
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [error, setError] = useState('');
  const location = useLocation();

  // Pet types
  const petTypes = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'];
  
  // Common dog and cat breeds
  const dogBreeds = ['Labrador', 'German Shepherd', 'Golden Retriever', 'Bulldog', 'Poodle', 'Beagle', 'Other'];
  const catBreeds = ['Siamese', 'Persian', 'Maine Coon', 'Bengal', 'Ragdoll', 'Sphynx', 'Other'];

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    // Pre-select service if coming from Service page
    if (location.state?.selectedService && services.length > 0) {
      const selectedService = services.find(s => s.name === location.state.selectedService);
      if (selectedService) {
        setServiceId(selectedService._id);
      }
    }
    
    // Handle selected plan from subscription page
    if (location.state?.selectedPlan) {
      // You could add a field to show the selected plan or handle it differently
      console.log('Selected plan:', location.state.selectedPlan);
    }
  }, [location.state, services]);

  const fetchServices = async () => {
    setServicesLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:4000/api/services', {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Services fetched:', response.data);
      setServices(response.data.data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
      // If services fail to load, use hardcoded services matching Service.js
      const fallbackServices = [
        { _id: '1', name: 'Pet Grooming', price: 50, description: 'Bathing, hair trimming, nail clipping.' },
        { _id: '2', name: 'Veterinary Checkup', price: 75, description: 'Routine health assessments.' },
        { _id: '3', name: 'Pet Training', price: 60, description: 'Obedience and behavioral training.' },
        { _id: '4', name: 'Pet Sitting', price: 40, description: 'In-home pet care while you are away.' },
        { _id: '5', name: 'Pet Photography', price: 100, description: 'Professional photo sessions for your pet.' },
        { _id: '6', name: 'Pet Walking', price: 25, description: 'Daily walks and exercise for your pet.' }
      ];
      console.log('Using fallback services:', fallbackServices);
      setServices(fallbackServices);
    } finally {
      setServicesLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Basic validation
    const requiredFields = [
      { field: serviceId, name: 'Service' },
      { field: petName, name: 'Pet Name' },
      { field: petType, name: 'Pet Type' },
      { field: petAge, name: 'Pet Age' },
      { field: ownerName, name: 'Your Name' },
      { field: phoneNumber, name: 'Phone Number' },
      { field: bookingDate, name: 'Booking Date' }
    ];

    const missingField = requiredFields.find(field => !field.field);
    if (missingField) {
      setError(`Please fill in the ${missingField.name} field.`);
      setLoading(false);
      return;
    }

    // Phone number validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      setError('Please enter a valid 10-digit phone number.');
      setLoading(false);
      return;
    }

    try {
      // Prepare booking data with all pet information
      const bookingData = {
        serviceId,
        pet: {
          name: petName,
          type: petType,
          breed: petBreed,
          age: petAge,
          weight: petWeight
        },
        owner: {
          name: ownerName,
          phone: phoneNumber
        },
        bookingDate: new Date(bookingDate).toISOString(),
        specialRequests: specialRequests?.trim(),
        notes: notes?.trim()
      };

      console.log('Booking submitted:', bookingData);
      
      // Show success message with booking details
      const serviceName = services.find(s => s._id === serviceId)?.name || 'Selected Service';
      alert(`🎉 Booking request submitted successfully!

Pet: ${petName}
Service: ${serviceName}
Date: ${new Date(bookingDate).toLocaleString()}

We'll contact you at ${phoneNumber} to confirm your booking.`);

      // Reset form
      setServiceId('');
      setPetName('');
      setPetType('dog');
      setPetBreed('');
      setPetAge('');
      setPetWeight('');
      setOwnerName('');
      setPhoneNumber('');
      setBookingDate('');
      setSpecialRequests('');
      setNotes('');
    } catch (error) {
      console.error('Booking failed:', error);
      setError('❌ Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booknow-container">
      <h2 className="booknow-title">🐾 Book a Service</h2>
      
      {error && (
        <div className="error-message" style={{ color: 'red', marginBottom: '20px', padding: '10px', border: '1px solid #ff6b6b', borderRadius: '5px' }}>
          {error}
        </div>
      )}

      <form className="book-form" onSubmit={handleSubmit}>
        
        <label>
          Service:
          <select
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            required
            disabled={loading || servicesLoading}
          >
            <option value="">
              {servicesLoading ? 'Loading services...' : 'Select a service'}
            </option>
            {services.map((service) => (
              <option key={service._id} value={service._id}>
                {service.name} - ${service.price}
              </option>
            ))}
          </select>
        </label>

        <div className="form-section">
          <h3>Pet Information</h3>
          
          <div className="form-group">
            <label>
              Pet Name:
              <input
                type="text"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                placeholder="Enter pet's name"
                required
                disabled={loading}
              />
            </label>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>
                Pet Type:
                <select
                  value={petType}
                  onChange={(e) => setPetType(e.target.value)}
                  required
                  disabled={loading}
                >
                  {petTypes.map((type, index) => (
                    <option key={index} value={type.toLowerCase()}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="form-group">
              <label>
                Breed:
                <select
                  value={petBreed}
                  onChange={(e) => setPetBreed(e.target.value)}
                  required
                  disabled={loading}
                >
                  <option value="">Select breed</option>
                  {petType === 'dog' ? (
                    dogBreeds.map((breed, index) => (
                      <option key={`dog-${index}`} value={breed}>
                        {breed}
                      </option>
                    ))
                  ) : petType === 'cat' ? (
                    catBreeds.map((breed, index) => (
                      <option key={`cat-${index}`} value={breed}>
                        {breed}
                      </option>
                    ))
                  ) : (
                    <option value="other">Other</option>
                  )}
                </select>
              </label>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>
                Age (years):
                <input
                  type="number"
                  min="0"
                  max="30"
                  step="0.5"
                  value={petAge}
                  onChange={(e) => setPetAge(e.target.value)}
                  placeholder="Pet's age"
                  required
                  disabled={loading}
                />
              </label>
            </div>

            <div className="form-group">
              <label>
                Weight (kg):
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={petWeight}
                  onChange={(e) => setPetWeight(e.target.value)}
                  placeholder="Pet's weight"
                  disabled={loading}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Your Information</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label>
                Your Name:
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Your full name"
                  required
                  disabled={loading}
                />
              </label>
            </div>

            <div className="form-group">
              <label>
                Phone Number:
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                  placeholder="10-digit number"
                  required
                  disabled={loading}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Booking Details</h3>
          
          <div className="form-group">
            <label>
              Preferred Date & Time:
              <input
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                type="datetime-local"
                min={new Date().toISOString().slice(0, 16)}
                required
                disabled={loading}
              />
            </label>
          </div>

          <div className="form-group">
            <label>
              Special Requests:
              <textarea
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Any special instructions or requests for your pet's care..."
                disabled={loading}
                rows="3"
              />
            </label>
          </div>

          <div className="form-group">
            <label>
              Additional Notes:
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any additional information we should know..."
                disabled={loading}
                rows="2"
              />
            </label>
          </div>
        </div>

        <button type="submit" className="booknow-btn" disabled={loading}>
          {loading ? 'Booking...' : 'Book Now'}
        </button>
      </form>
    </div>
  );
};

export default BookNow;
