import React, { useState, useEffect } from 'react';
import './ServiceManagement.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const ServiceManagement = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        duration: '',
        category: ''
    });

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/admin/services`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch services');
            }

            const data = await response.json();
            setServices(data.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const url = editingService 
                ? `${API_BASE_URL}/admin/services/${editingService._id}`
                : `${API_BASE_URL}/admin/services`;
            
            const method = editingService ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method,
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Failed to save service');
            }

            await fetchServices();
            setShowAddForm(false);
            setEditingService(null);
            setFormData({
                name: '',
                description: '',
                price: '',
                duration: '',
                category: ''
            });
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setFormData({
            name: service.name,
            description: service.description,
            price: service.price,
            duration: service.duration,
            category: service.category
        });
        setShowAddForm(true);
    };

    const handleDelete = async (serviceId) => {
        if (!window.confirm('Are you sure you want to delete this service?')) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/admin/services/${serviceId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to delete service');
            }

            await fetchServices();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleToggleStatus = async (serviceId, isActive) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/admin/services/${serviceId}/status`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ isActive: !isActive })
            });

            if (!response.ok) {
                throw new Error('Failed to update service status');
            }

            await fetchServices();
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) {
        return (
            <div className="service-management">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading services...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="service-management">
            <header className="page-header">
                <h1>Service Management</h1>
                <p>Manage all services offered by the pet service platform</p>
                <button 
                    className="add-service-btn"
                    onClick={() => setShowAddForm(true)}
                >
                    + Add New Service
                </button>
            </header>

            {error && (
                <div className="error-message">
                    <p>{error}</p>
                    <button onClick={() => setError('')}>Dismiss</button>
                </div>
            )}

            {showAddForm && (
                <div className="service-form-modal">
                    <div className="modal-content">
                        <h2>{editingService ? 'Edit Service' : 'Add New Service'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Service Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Price ($)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Duration (minutes)</label>
                                    <input
                                        type="number"
                                        name="duration"
                                        value={formData.duration}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select category</option>
                                    <option value="grooming">Grooming</option>
                                    <option value="training">Training</option>
                                    <option value="health">Health</option>
                                    <option value="boarding">Boarding</option>
                                    <option value="daycare">Daycare</option>
                                </select>
                            </div>
                            <div className="form-actions">
                                <button type="submit" className="save-btn">
                                    {editingService ? 'Update' : 'Create'} Service
                                </button>
                                <button 
                                    type="button" 
                                    className="cancel-btn"
                                    onClick={() => {
                                        setShowAddForm(false);
                                        setEditingService(null);
                                        setFormData({
                                            name: '',
                                            description: '',
                                            price: '',
                                            duration: '',
                                            category: ''
                                        });
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <section className="services-grid">
                {services.map(service => (
                    <div key={service._id} className={`service-card ${!service.isActive ? 'inactive' : ''}`}>
                        <div className="service-header">
                            <h3>{service.name}</h3>
                            <span className={`status-badge ${service.isActive ? 'active' : 'inactive'}`}>
                                {service.isActive ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                        <div className="service-details">
                            <p className="description">{service.description}</p>
                            <div className="service-meta">
                                <span className="price">${service.price}</span>
                                <span className="duration">{service.duration} min</span>
                                <span className="category">{service.category}</span>
                            </div>
                        </div>
                        <div className="service-actions">
                            <button 
                                className="edit-btn"
                                onClick={() => handleEdit(service)}
                            >
                                Edit
                            </button>
                            <button 
                                className={`status-btn ${service.isActive ? 'deactivate' : 'activate'}`}
                                onClick={() => handleToggleStatus(service._id, service.isActive)}
                            >
                                {service.isActive ? 'Deactivate' : 'Activate'}
                            </button>
                            <button 
                                className="delete-btn"
                                onClick={() => handleDelete(service._id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </section>

            {services.length === 0 && (
                <div className="no-services">
                    <p>No services found. Click "Add New Service" to create your first service.</p>
                </div>
            )}
        </div>
    );
};

export default ServiceManagement;
