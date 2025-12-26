import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AdminDashboard.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || (import.meta && import.meta.env && import.meta.env.VITE_BACKEND_URL) || 'http://localhost:5001/api';

const buildInitialData = () => ({
    totals: {
        users: 0,
        activeToday: 0,
        bookings: 0,
        revenue: 0,
        services: 0,
        pets: 0
    },
    logins: [],
    serviceBookings: [],
    petBookings: [],
    recentBookings: [],
    todaysBookings: [],
    topServices: [],
    newUsers: []
});

const formatDate = (value) => {
    if (!value) return 'N/A';
    const date = new Date(value);
    return date.toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

const formatCurrency = (amount = 0) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(amount);
};

const AdminDashboard = () => {
    const { user, isAuthenticated } = useAuth();
    const [overview, setOverview] = useState(buildInitialData());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isLiveData, setIsLiveData] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(new Date().toISOString());

    useEffect(() => {
        fetchDashboardStats();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const mapPayloadToOverview = (payload = {}) => ({
        totals: {
            users: payload.totalUsers ?? payload.users ?? 0,
            activeToday: payload.activeUsers ?? payload.active ?? 0,
            bookings: payload.totalBookings ?? payload.bookings ?? 0,
            revenue: payload.totalRevenue ?? payload.revenue ?? 0,
            services: payload.totalServices ?? payload.services ?? 0,
            pets: payload.totalPets ?? payload.pets ?? 0,
        },
        logins: payload.recentLogins ?? payload.logins ?? [],
        serviceBookings: payload.serviceBookings ?? payload.recentBookings ?? [],
        petBookings: payload.petBookings ?? [],
        recentBookings: payload.recentBookings ?? [],
        todaysBookings: payload.todaysBookings ?? [],
        topServices: payload.topServices ?? [],
        newUsers: payload.newUsers ?? []
    });

    const fetchDashboardStats = async () => {
        setLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
            const headers = {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            };

            console.log('Fetching dashboard stats from:', `${API_BASE_URL}/admin/dashboard/stats`);
            const response = await fetch(`${API_BASE_URL}/admin/dashboard/stats`, { headers });
            console.log('Dashboard response status:', response.status);
            if (!response.ok) {
                throw new Error(`Failed to fetch dashboard stats: ${response.status}`);
            }

            const text = await response.text();
            console.log('Dashboard raw response:', text);
            let json;
            try {
                json = text ? JSON.parse(text) : {};
            } catch {
                throw new Error('Server did not return valid JSON for dashboard stats');
            }

            const payload = json.data || json;
            console.log('Dashboard payload:', payload);
            setOverview(mapPayloadToOverview(payload));
            setIsLiveData(true);
            setLastUpdated(new Date().toISOString());
        } catch (err) {
            setError(err.message);
            setOverview(buildInitialData());
            setIsLiveData(false);
            setLastUpdated(new Date().toISOString());
        } finally {
            setLoading(false);
        }
    };

    const statCards = useMemo(() => ([
        { label: 'Total users', value: overview.totals.users, accent: 'indigo' },
        { label: 'Active today', value: overview.totals.activeToday, accent: 'emerald' },
        { label: 'Bookings', value: overview.totals.bookings, accent: 'blue' },
        { label: 'Revenue', value: formatCurrency(overview.totals.revenue), accent: 'amber' },
        { label: 'Services live', value: overview.totals.services, accent: 'purple' },
        { label: 'Pets onboarded', value: overview.totals.pets, accent: 'pink' },
    ]), [overview]);

    if (loading) {
        return (
            <div style={{ padding: 20, background: 'yellow' }}>
                <div style={{ background: 'red', color: 'white', padding: 4, position: 'fixed', top: 0, left: 0, zIndex: 9999 }}>
                    AdminDashboard loading
                </div>
                <p>Loading admin dashboard...</p>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <header className="dashboard-header">
                <div>
                    <p className="eyebrow">Admin overview</p>
                    <h1>Control center</h1>
                    <p className="muted">Track logins, bookings, and pet activity at a glance.</p>
                </div>
                <div className="header-actions">
                    {isAuthenticated && user && (
                        <div className="user-info" style={{ 
                            background: '#f3f4f6', 
                            padding: '8px 12px', 
                            borderRadius: '8px', 
                            fontSize: '14px',
                            marginBottom: '8px'
                        }}>
                            <strong>Logged in as:</strong> {user.email || user.username}
                            {user.role && <span style={{ marginLeft: '8px', color: '#6b7280' }}>({user.role})</span>}
                        </div>
                    )}
                    <span className={`status-chip ${isLiveData ? 'live' : 'demo'}`}>
                        {isLiveData ? 'Live data' : 'Offline'}
                    </span>
                    <button className="refresh-btn" onClick={fetchDashboardStats}>
                        Refresh data
                    </button>
                    <div className="timestamp">Updated {formatDate(lastUpdated)}</div>
                </div>
            </header>

            {error && (
                <div className="error-banner">
                    <span>⚠️ {error}</span>
                </div>
            )}

            <main className="dashboard-main">
                <section className="stats-grid">
                    {statCards.map((card) => (
                        <div key={card.label} className={`stat-card accent-${card.accent}`}>
                            <p className="stat-label">{card.label}</p>
                            <h3 className="stat-value">{card.value}</h3>
                        </div>
                    ))}
                </section>

                <section className="panels-grid">
                    <div className="panel">
                        <div className="panel-header">
                            <h2>User logins</h2>
                            <span className="pill">{overview.logins.length} events</span>
                        </div>
                        <div className="list">
                            {overview.logins.map((item, idx) => (
                                <div key={idx} className="list-row">
                                    <div className="avatar">{item.name?.[0] || '?'}</div>
                                    <div className="list-meta">
                                        <p className="title">{item.name}</p>
                                        <p className="subtitle">{item.email}</p>
                                    </div>
                                    <div className="list-extra">
                                        <span className="tag subtle">{item.method || 'Password'}</span>
                                        <span className="time">{formatDate(item.time)}</span>
                                    </div>
                                </div>
                            ))}
                            {overview.logins.length === 0 && <p className="empty">No login activity yet.</p>}
                        </div>
                    </div>

                    <div className="panel">
                        <div className="panel-header">
                            <h2>Service bookings</h2>
                            <span className="pill">{overview.serviceBookings.length} records</span>
                        </div>
                        <div className="list">
                            {overview.serviceBookings.map((item, idx) => (
                                <div key={idx} className="list-row">
                                    <div className="avatar service">S</div>
                                    <div className="list-meta">
                                        <p className="title">{item.user || item.customerId?.username || 'Unknown user'}</p>
                                        <p className="subtitle">{item.service || item.serviceId?.name}</p>
                                    </div>
                                    <div className="list-extra">
                                        <span className="tag">{item.status || 'Pending'}</span>
                                        <span className="time">{formatDate(item.bookingDate || item.date || item.createdAt)}</span>
                                        {(item.totalPrice !== undefined || item.value !== undefined) && (
                                            <span className="badge">{formatCurrency(item.totalPrice ?? item.value)}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {overview.serviceBookings.length === 0 && <p className="empty">No bookings to show.</p>}
                        </div>
                    </div>

                    <div className="panel">
                        <div className="panel-header">
                            <h2>Pet bookings</h2>
                            <span className="pill">{overview.petBookings.length} records</span>
                        </div>
                        <div className="list">
                            {overview.petBookings.map((item, idx) => (
                                <div key={idx} className="list-row">
                                    <div className="avatar pet">P</div>
                                    <div className="list-meta">
                                        <p className="title">{item.user || item.owner}</p>
                                        <p className="subtitle">{item.pet} • {item.type}</p>
                                    </div>
                                    <div className="list-extra">
                                        <span className="tag alt">{item.status || 'Pending'}</span>
                                        <span className="time">{formatDate(item.date)}</span>
                                    </div>
                                </div>
                            ))}
                            {overview.petBookings.length === 0 && <p className="empty">No pet bookings yet.</p>}
                        </div>
                    </div>

                    <div className="panel">
                        <div className="panel-header">
                            <h2>Recent activity</h2>
                            <span className="pill">{overview.recentBookings.length} items</span>
                        </div>
                        <div className="list compact">
                            {overview.recentBookings.map((item, idx) => (
                                <div key={idx} className="list-row">
                                    <div className="avatar activity">A</div>
                                    <div className="list-meta">
                                        <p className="title">{item.customer || item.customerId?.username}</p>
                                        <p className="subtitle">Booked {item.item || item.serviceId?.name}</p>
                                    </div>
                                    <div className="list-extra">
                                        <span className="time">{formatDate(item.at || item.createdAt)}</span>
                                    </div>
                                </div>
                            ))}
                            {overview.recentBookings.length === 0 && <p className="empty">No recent activity.</p>}
                        </div>
                    </div>
                </section>

                <section className="panels-grid">
                    <div className="panel">
                        <div className="panel-header">
                            <h2>Today&apos;s bookings</h2>
                            <span className="pill">{overview.todaysBookings.length} today</span>
                        </div>
                        <div className="list">
                            {overview.todaysBookings.map((item, idx) => (
                                <div key={idx} className="list-row">
                                    <div className="avatar activity">T</div>
                                    <div className="list-meta">
                                        <p className="title">{item.customer || item.customerId?.username}</p>
                                        <p className="subtitle">{item.service || item.serviceId?.name}</p>
                                    </div>
                                    <div className="list-extra">
                                        <span className="tag">{item.status || item.statusText || 'Scheduled'}</span>
                                        <span className="time">{formatDate(item.at || item.createdAt)}</span>
                                    </div>
                                </div>
                            ))}
                            {overview.todaysBookings.length === 0 && <p className="empty">No bookings created today.</p>}
                        </div>
                    </div>

                    <div className="panel">
                        <div className="panel-header">
                            <h2>Top services</h2>
                            <span className="pill">{overview.topServices.length} services</span>
                        </div>
                        <div className="list">
                            {overview.topServices.map((svc, idx) => (
                                <div key={idx} className="list-row">
                                    <div className="avatar service">S</div>
                                    <div className="list-meta">
                                        <p className="title">{svc.name}</p>
                                        <p className="subtitle">{svc.category || 'Service'} • {svc.totalBookings} bookings</p>
                                    </div>
                                </div>
                            ))}
                            {overview.topServices.length === 0 && <p className="empty">No service statistics yet.</p>}
                        </div>
                    </div>

                    <div className="panel">
                        <div className="panel-header">
                            <h2>New signups</h2>
                            <span className="pill">Last {overview.newUsers.length}</span>
                        </div>
                        <div className="list">
                            {overview.newUsers.map((user, idx) => (
                                <div key={idx} className="list-row">
                                    <div className="avatar">{(user.name || user.username || '?')[0]}</div>
                                    <div className="list-meta">
                                        <p className="title">{user.name || user.username}</p>
                                        <p className="subtitle">{user.email}</p>
                                    </div>
                                    <div className="list-extra">
                                        <span className="time">{formatDate(user.createdAt)}</span>
                                    </div>
                                </div>
                            ))}
                            {overview.newUsers.length === 0 && <p className="empty">No recent user signups.</p>}
                        </div>
                    </div>
                </section>

                <section className="quick-actions">
                    <h2>Quick actions</h2>
                    <div className="actions-grid">
                        <Link to="/admin/users" className="action-card">
                            <span className="action-icon">👥</span>
                            <div>
                                <h3>Manage users</h3>
                                <p>Review access, deactivate or promote</p>
                            </div>
                        </Link>
                        <Link to="/admin/services" className="action-card">
                            <span className="action-icon">🐾</span>
                            <div>
                                <h3>Services</h3>
                                <p>Create, edit or pause offerings</p>
                            </div>
                        </Link>
                        <Link to="/admin/bookings" className="action-card">
                            <span className="action-icon">📅</span>
                            <div>
                                <h3>Bookings</h3>
                                <p>All service and pet bookings</p>
                            </div>
                        </Link>
                        <Link to="/admin/logs" className="action-card">
                            <span className="action-icon">📜</span>
                            <div>
                                <h3>System logs</h3>
                                <p>Audit recent admin actions</p>
                            </div>
                        </Link>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default AdminDashboard;
