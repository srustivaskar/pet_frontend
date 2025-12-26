// Admin authentication utilities

// Check if user is admin
export const isAdmin = (user) => {
    return user && user.role === 'admin';
};

// Check if user has admin privileges
export const hasAdminPrivileges = () => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    
    if (!token || !userStr) {
        return false;
    }
    
    try {
        const user = JSON.parse(userStr);
        return isAdmin(user);
    } catch (error) {
        console.error('Error parsing user data:', error);
        return false;
    }
};

// Get admin authentication headers
export const getAdminAuthHeaders = () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
        throw new Error('No authentication token found');
    }
    
    return {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    };
};

// Admin API request wrapper
export const adminApiRequest = async (url, options = {}) => {
    const headers = getAdminAuthHeaders();
    
    const config = {
        headers,
        ...options
    };
    
    try {
        const response = await fetch(url, config);
        
        if (response.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
            throw new Error('Authentication required');
        }
        
        if (response.status === 403) {
            throw new Error('Admin privileges required');
        }
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Admin API request failed:', error);
        throw error;
    }
};

// Admin logout
export const adminLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
};

// Format date for admin display
export const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

// Format currency
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount || 0);
};

// Debounce function for search inputs
export const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
};
