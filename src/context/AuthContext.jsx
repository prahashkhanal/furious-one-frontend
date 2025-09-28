// src/context/AuthContext.jsx
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

// Custom hook to use the auth context easily
export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  // Try to load user token from local storage on initial load
  // Ensure 'user' from localStorage is parsed and includes email if present
  const [user, setUser] = useState(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Base URL for your backend API
  const API_URL = 'https://pseudoapprehensive-lucia-unsubservient.ngrok-free.dev'; 

  // --- Login Function ---
  const login = async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Store token and the full user object returned by the backend (which now includes email)
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({ username: data.user.username, email: data.user.email })); // <--- UPDATED: Store username and email
      setToken(data.token);
      setUser({ username: data.user.username, email: data.user.email }); // <--- UPDATED: Set username and email

    } catch (err) {
      setError(err.message);
      console.error('Login Error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  // --- Register Function ---
  // <--- UPDATED: Added 'email' parameter
  const register = async (username, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password }), // <--- UPDATED: Send email in body
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Automatically log the user in after successful registration
      // The backend /register now returns a token and user object, so we can use that directly
      // Or, as per previous logic, call login with the credentials
      // We'll call login to ensure consistent state handling (token, user in context/localStorage)
      await login(username, password); // Your login function correctly uses username and password

    } catch (err) {
      setError(err.message);
      console.error('Registration Error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  // --- Logout Function ---
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // You might also redirect the user to the home page here, handled by Navbar's handleLogout
  };

  const value = {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!token, // <--- UPDATED: Use token to determine authentication status
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};