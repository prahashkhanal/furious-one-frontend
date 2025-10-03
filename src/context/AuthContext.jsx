// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react'; // Added useEffect

const AuthContext = createContext(null);

// Custom hook to use the auth context easily
export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    // Try to load user token from local storage on initial load
    // Ensure 'user' from localStorage is parsed and includes email if present
    const [user, setUser] = useState(null); // Initialize as null, populate in useEffect
    const [token, setToken] = useState(null); // Initialize as null, populate in useEffect
    const [loading, setLoading] = useState(true); // Start loading as true for initial check
    const [error, setError] = useState(null);

    // *** THIS IS THE CRITICAL CHANGE ***
    // Use an environment variable for the deployed backend URL,
    // falling back to localhost for local development.
    const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3001';

    // useEffect to handle initial load from localStorage
    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            setToken(storedToken);
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user from localStorage:", e);
                localStorage.removeItem('user'); // Clear corrupted data
                localStorage.removeItem('token');
            }
        }
        setLoading(false); // Set loading to false after initial check
    }, []);

    // --- Login Function ---
    const login = async (username, password) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_URL}/api/login`, {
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
            localStorage.setItem('user', JSON.stringify({ username: data.user.username, email: data.user.email, id: data.user.id }));
            setToken(data.token);
            setUser({ username: data.user.username, email: data.user.email, id: data.user.id });
            return { success: true, message: "Login successful" }; // Return success status

        } catch (err) {
            setError(err.message);
            console.error('Login Error:', err.message);
            return { success: false, message: err.message }; // Return failure status
        } finally {
            setLoading(false);
        }
    };

    // --- Register Function ---
    const register = async (username, email, password) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_URL}/api/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            // After successful registration, directly use the token and user from the registration response
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify({ username: data.user.username, email: data.user.email, id: data.user.id }));
            setToken(data.token);
            setUser({ username: data.user.username, email: data.user.email, id: data.user.id });
            return { success: true, message: "Registration successful" }; // Return success status

        } catch (err) {
            setError(err.message);
            console.error('Registration Error:', err.message);
            return { success: false, message: err.message }; // Return failure status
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
        isAuthenticated: !!token,
        API_URL // Expose API_URL if other components need to build paths (e.g., for general F1 data)
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};