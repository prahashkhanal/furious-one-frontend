import React, { useState, useEffect } from 'react';
import DriverCard from "../components/DriverCard";
import driverImages from "../driverImages";

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // New API URL pointing to your local backend server
    const apiUrl = 'http://localhost:3001/api/drivers';
    
    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        // The data from our backend is already in the correct format,
        // so we can directly use it.
        setDrivers(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Could not fetch the driver data:", error);
        setError("Failed to load driver data. Please try again later.");
        setLoading(false);
      });
  }, []);

  const filteredDrivers = drivers.filter(driver =>
    driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.team.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main>
      <h2>Drivers</h2>
      <input
        type="text"
        placeholder="Search drivers by name or team..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '8px', width: '300px', marginBottom: '20px' }}
      />
      <div className="driver-grid">
        {loading ? (
          <p>Loading drivers...</p>
        ) : error ? (
          <p style={{ color: 'red' }}>{error}</p>
        ) : (
          filteredDrivers.map((driver, index) => (
            <DriverCard 
              key={index}
              name={driver.name}
              team={driver.team}
              points={driver.points}
              image={driverImages[driver.name] || "https://via.placeholder.com/150"}
            />
          ))
        )}
      </div>
    </main>
  );
}

export default Drivers;