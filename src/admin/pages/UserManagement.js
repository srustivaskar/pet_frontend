import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './UserManagement.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const getAdminToken = () => localStorage.getItem('adminToken') || localStorage.getItem('token');

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalUsers: 0
    });
    const [filters, setFilters] = useState({
        search: '',
        role: '',
        isActive: ''
    });

    const totals = useMemo(() => {
        const active = users.filter(u => u.isActive).length;
        return {
            total: pagination.totalUsers || users.length,
            active,
            inactive: (pagination.totalUsers || users.length) - active
        };
    }, [users, pagination.totalUsers]);

    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            const token = getAdminToken();
            const queryParams = new URLSearchParams({
                page: pagination.currentPage,
                limit: 10,
                ...filters
            });

            const response = await fetch(`${API_BASE_URL}/admin/users?${queryParams}`, {
                headers: {
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }

            const data = await response.json();
            setUsers(data.data || []);
            setPagination(data.pagination || { currentPage: 1, totalPages: 1, totalUsers: data.data?.length || 0 });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [pagination.currentPage, filters]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
        setPagination(prev => ({ ...prev, currentPage: 1 }));
    };

    const handleStatusToggle = async (userId, currentStatus) => {
        try {
            const token = getAdminToken();
            const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/status`, {
                method: 'PUT',
                headers: {
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ isActive: !currentStatus })
            });

            if (!response.ok) {
                throw new Error('Failed to update user status');
            }

            await fetchUsers();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
            return;
        }

        try {
            const token = getAdminToken();
            const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
                method: 'DELETE',
                headers: {
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to delete user');
            }

            await fetchUsers();
        } catch (err) {
            setError(err.message);
        }
    };

    const handlePageChange = (page) => {
        setPagination(prev => ({ ...prev, currentPage: page }));
    };

    if (loading) {
        return (
            <div className="user-management">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading users...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="user-management">
            <header className="page-header">
                <div>
                    <p className="eyebrow">Admin users</p>
                    <h1>All user accounts</h1>
                    <p className="muted">View and manage every user who logs into the site.</p>
                </div>
                <div className="mini-stats">
                    <div className="mini-card">
                        <span className="label">Total</span>
                        <span className="value">{totals.total}</span>
                    </div>
                    <div className="mini-card">
                        <span className="label">Active</span>
                        <span className="value success">{totals.active}</span>
                    </div>
                    <div className="mini-card">
                        <span className="label">Inactive</span>
                        <span className="value warn">{totals.inactive}</span>
                    </div>
                </div>
            </header>

            {error && (
                <div className="error-message">
                    <p>{error}</p>
                    <button onClick={() => setError('')}>Dismiss</button>
                </div>
            )}

            <section className="filters-section">
                <div className="filters-grid">
                    <div className="filter-group">
                        <label htmlFor="search">Search Users</label>
                        <input
                            type="text"
                            id="search"
                            name="search"
                            value={filters.search}
                            onChange={handleFilterChange}
                            placeholder="Search by username, email, or name..."
                        />
                    </div>

                    <div className="filter-group">
                        <label htmlFor="role">Role</label>
                        <select
                            id="role"
                            name="role"
                            value={filters.role}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Roles</option>
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="isActive">Status</label>
                        <select
                            id="isActive"
                            name="isActive"
                            value={filters.isActive}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Status</option>
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>
                    </div>
                </div>
            </section>

            <section className="users-table-section">
                <div className="table-container">
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Joined</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user._id}>
                                    <td className="user-info">
                                        <div className="user-avatar">
                                            {(user.name || user.username || '?').charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="user-name">{user.name || user.username || 'Unknown'}</div>
                                            {user.username && <div className="user-username">@{user.username}</div>}
                                            {user.phone && <div className="user-phone">{user.phone}</div>}
                                        </div>
                                    </td>
                                    <td>{user.email || 'N/A'}</td>
                                    <td>
                                        <span className={`role-badge ${user.role}`}>
                                            {user.role || 'user'}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                                            {user.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</td>
                                    <td className="actions-cell">
                                        <button
                                            className={`status-toggle-btn ${user.isActive ? 'deactivate' : 'activate'}`}
                                            onClick={() => handleStatusToggle(user._id, user.isActive)}
                                        >
                                            {user.isActive ? 'Deactivate' : 'Activate'}
                                        </button>
                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDeleteUser(user._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {users.length === 0 && (
                        <div className="no-results">
                            <p>No users found matching your criteria.</p>
                        </div>
                    )}
                </div>

                {pagination.totalPages > 1 && (
                    <div className="pagination">
                        <button
                            disabled={pagination.currentPage === 1}
                            onClick={() => handlePageChange(pagination.currentPage - 1)}
                        >
                            Previous
                        </button>
                        <span className="page-info">
                            Page {pagination.currentPage} of {pagination.totalPages}
                        </span>
                        <button
                            disabled={pagination.currentPage === pagination.totalPages}
                            onClick={() => handlePageChange(pagination.currentPage + 1)}
                        >
                            Next
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
};

export default UserManagement;
