// src/pages/Fixtures.jsx
import React, { useState, useEffect } from 'react';
import FixtureCard from "../components/FixtureCard";
import countryCodeMapping from "../countryCodeMapping";

function Fixtures() {
  const [fixtures, setFixtures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const currentYear = new Date().getFullYear(); // Get current year

  useEffect(() => {
    // Assuming you want fixtures for the current year
    const apiUrl = `http://localhost:3001/api/fixtures`;
    
    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setFixtures(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Could not fetch the fixtures data:", error);
        setError("Failed to load fixtures data. Please try again later.");
        setLoading(false);
      });
  }, []);

  return (
    <main>
      <h2>F1 {currentYear} Fixtures</h2> {/* Dynamic year in heading */}
      <div className="fixtures-grid">
        {loading ? (
          <p>Loading fixtures...</p>
        ) : error ? (
          <p style={{ color: 'red' }}>{error}</p>
        ) : (
          fixtures.map((fixture, index) => (
            <FixtureCard 
              key={index}
              round={fixture.round}
              raceName={fixture.raceName}
              circuitName={fixture.Circuit.circuitName}
              date={fixture.date}
              flagUrl={countryCodeMapping[fixture.Circuit.Location.country] ? `https://flagcdn.com/w40/${countryCodeMapping[fixture.Circuit.Location.country]}.png` : null}
              year={currentYear} // Pass the current year
            />
          ))
        )}
      </div>
    </main>
  );
}

export default Fixtures;