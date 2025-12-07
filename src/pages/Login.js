import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  // Form state
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        console.log('Attempting login with:', formData.username);
        // Handle login
        const result = await login(formData.username, formData.password);
        console.log('Login result:', result);
        if (result.success) {
          navigate(from, { replace: true });
        } else {
          setError(result.message || 'Invalid credentials');
        }
      } else {
        // Handle signup
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        
        // Call the signup function from AuthContext
        const result = await signup({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          role: 'user'
        });
        
        if (result.success) {
          // Show success message and switch to login form
          setError('Account created successfully! Please sign in.');
          setIsLogin(true);
          // Clear the form
          setFormData({
            username: '',
            email: '',
            password: '',
            confirmPassword: ''
          });
        } else {
          setError(result.message || 'Failed to create account');
        }
      }
    } catch (error) {
      console.error('Authentication error:', error);
      // Check for network errors
      if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
        setError('Unable to connect to the server. Please check your internet connection.');
      } else {
        setError(error.message || 'An error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleAuthMode = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    setError('');
    setIsLogin(!isLogin);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <span className="logo-icon">🐾</span>
            <span className="logo-text">PetService</span>
          </div>
          <h1 className="login-title">{isLogin ? 'Sign In' : 'Create Account'}</h1>
          <p className="login-subtitle">
            {isLogin ? 'Sign in to continue to PetService' : 'Create your PetService account'}
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username" className="form-label">Username</label>
            <input
              id="username"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your username"
              required
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              {isLogin ? 'Password' : 'Create Password'}
            </label>
            <div className="password-input-container">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                placeholder={isLogin ? "Enter your password" : "Create a password"}
                required
                minLength="6"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={togglePasswordVisibility}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="form-input"
                placeholder="Confirm your password"
                required={!isLogin}
                minLength="6"
              />
            </div>
          )}

          {isLogin && (
            <div className="form-options">
              <Link to="/forgot-password" className="forgot-password">
                Forgot password?
              </Link>
            </div>
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={loading || !formData.username || !formData.password || 
              (!isLogin && (!formData.email || !formData.confirmPassword))}
          >
            {loading ? (
              <span className="loading-spinner">⟳</span>
            ) : null}
            {loading 
              ? isLogin 
                ? 'Signing in...' 
                : 'Creating account...'
              : isLogin 
                ? 'Sign In' 
                : 'Create Account'}
          </button>
        </form>

        <div className="login-footer">
          <p className="toggle-auth-mode">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button 
              type="button" 
              className="toggle-auth-btn"
              onClick={toggleAuthMode}
              disabled={loading}
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
