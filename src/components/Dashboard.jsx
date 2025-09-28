// src/components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [userData, setUserData] = useState(null);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProtectedData = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                setMessage('Please log in to view this page.');
                navigate('/login');
                return;
            }

            try {
                const response = await fetch('http://localhost:3001/api/protected', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-auth-token': token, // Send the token in the header
                    },
                });

                const data = await response.json();

                if (response.ok) {
                    setUserData(data);
                } else {
                    setMessage(data.message || 'Failed to fetch data');
                    // If the token is invalid, log out the user
                    if (response.status === 401) {
                        localStorage.removeItem('token');
                        navigate('/login');
                    }
                }
            } catch (error) {
                setMessage('An error occurred while fetching data.');
                console.error('Fetch error:', error);
            }
        };

        fetchProtectedData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div>
            <h2>Dashboard</h2>
            {message && <p>{message}</p>}
            {userData ? (
                <div>
                    <p>Welcome, {userData.user.username}!</p>
                    <p>This is protected content.</p>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
};

export default Dashboard;