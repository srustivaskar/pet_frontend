import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const API_BASE = (import.meta && import.meta.env && import.meta.env.VITE_BACKEND_URL) || 'http://localhost:5001/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  // Set up axios defaults
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  const setAuthenticatedSession = (authUser, authToken) => {
    setUser(authUser);
    setIsAuthenticated(true);
    setToken(authToken);
    if (authToken) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
    }
  };

  // Check if user is authenticated on initial load
  useEffect(() => {
    const verifyAuth = async () => {
      const tokenFromStorage = localStorage.getItem('token');
      const adminToken = localStorage.getItem('adminToken');

      // If we have a normal token, verify with backend
      if (tokenFromStorage) {
        try {
          const response = await axios.get(`${API_BASE}/auth/me`, {
            headers: {
              'Authorization': `Bearer ${tokenFromStorage}`
            },
            timeout: 5000 // 5 second timeout
          });
          setAuthenticatedSession(response.data.user, tokenFromStorage);
          setLoading(false);
          return;
        } catch (error) {
          console.error('Auth verification failed:', error);
          logout();
        }
      }

      // Fallback: allow adminToken-only sessions (set by AdminLogin)
      if (!tokenFromStorage && adminToken) {
        const adminUserStr = localStorage.getItem('adminUser') || localStorage.getItem('user');
        const adminUser = adminUserStr ? JSON.parse(adminUserStr) : { role: 'admin', email: 'admin' };
        setAuthenticatedSession(adminUser, adminToken);
        setLoading(false);
        return;
      }

      setLoading(false);
    };

    // Add timeout to prevent infinite loading
    const timeoutId = setTimeout(() => {
      if (loading) {
        console.log('Auth verification timed out, proceeding without auth');
        setLoading(false);
      }
    }, 5000);

    verifyAuth();
    return () => clearTimeout(timeoutId);
  }, [loading]);

  const login = async (username, password) => {
    try {
      // Send login request to MongoDB backend
      const response = await axios.post(`${API_BASE}/auth/login`, {
        username,
        password
      });
      
      // Store token and user data
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setToken(token);
      setUser(user);
      setIsAuthenticated(true);
      
      return { success: true, message: 'Login successful', user };
    } catch (error) {
      console.error('Login error:', error);
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      return { success: false, message };
    }
  };
  const signup = async (userData) => {
    try {
      // Send signup request to MongoDB backend
      const response = await axios.post(`${API_BASE}/auth/register`, {
        username: userData.username,
        email: userData.email,
        password: userData.password,
        role: 'user'
      });
      
      return { 
        success: true, 
        message: 'Account created successfully! Please sign in.',
        user: response.data.user 
      };
    } catch (error) {
      console.error('Signup error:', error);
      
      // Handle different types of errors
      if (error.response?.data?.message) {
        return { success: false, message: error.response.data.message };
      }
      
      // Check for duplicate user error (MongoDB duplicate key error)
      if (error.response?.status === 400 || error.response?.status === 409) {
        return { success: false, message: 'Username or email already exists' };
      }
      
      const message = error.response?.data?.message || 'Signup failed. Please try again.';
      return { success: false, message };
    }
  };

  const logout = () => {
    // Remove token and user data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        login,
        signup,
        logout,
        setUser,
        setAuthenticatedSession
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
