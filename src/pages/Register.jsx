// src/pages/Register.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom'; // Import Link and useLocation
import './Auth.css'; // Import the new Auth.css for styling

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState(''); // New email state
  const [password, setPassword] = useState('');
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // To check current path for switch link (optional)

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Pass username, email, and password to the register function
      await register(username, email, password); 
      navigate('/'); // Redirect to home or dashboard after successful registration
    } catch (err) {
      console.error('Registration form error:', err);
    }
  };

  return (
    <div className="auth-page-container"> {/* Outer container for centering */}
      <div className="auth-form-card"> {/* Inner card for styling */}
        <h2>Register</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email:</label> {/* New email input */}
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        {/* Optional: Link to switch to Login page */}
        <p className="auth-switch-link">
            Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;