import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './AdminSidebar.css';

const AdminSidebar = () => {
    const location = useLocation();

    const menuItems = [
        {
            path: '/admin/dashboard',
            icon: '📊',
            label: 'Dashboard',
            description: 'Overview and statistics'
        },
        {
            path: '/admin/users',
            icon: '👥',
            label: 'Users',
            description: 'Manage all users'
        },
        {
            path: '/admin/bookings',
            icon: '📅',
            label: 'Bookings',
            description: 'View all bookings'
        },
        {
            path: '/admin/services',
            icon: '🐾',
            label: 'Services',
            description: 'Manage services'
        },
        {
            path: '/admin/pets',
            icon: '🐕',
            label: 'Pets',
            description: 'Manage pet profiles'
        },
        {
            path: '/admin/notifications',
            icon: '🔔',
            label: 'Notifications',
            description: 'View notifications'
        },
        {
            path: '/admin/logs',
            icon: '📋',
            label: 'Logs',
            description: 'System activity logs'
        },
        {
            path: '/admin/settings',
            icon: '⚙️',
            label: 'Settings',
            description: 'System settings'
        }
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <div className="admin-sidebar">
            <div className="sidebar-header">
                <h2>Admin Panel</h2>
                <p>Pet Service Management</p>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <div className="nav-content">
                            <span className="nav-label">{item.label}</span>
                            <span className="nav-description">{item.description}</span>
                        </div>
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                <Link to="/logout" className="logout-btn">
                    <span className="logout-icon">🚪</span>
                    <span>Logout</span>
                </Link>
            </div>
        </div>
    );
};

export default AdminSidebar;
