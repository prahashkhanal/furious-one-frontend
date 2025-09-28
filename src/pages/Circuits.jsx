import React, { useState, useEffect } from 'react';
import CircuitCard from "../components/CircuitCard";
import countryCodeMapping from "../countryCodeMapping";

function Circuits() {
  const [circuits, setCircuits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = 'http://localhost:3001/api/circuits';
    
    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        const formattedCircuits = data.map(circuit => {
          const countryCode = countryCodeMapping[circuit.Location.country];
          const flagUrl = countryCode ? `https://flagcdn.com/w40/${countryCode}.png` : null;
          
          return {
            name: circuit.circuitName,
            location: circuit.Location.locality,
            country: circuit.Location.country,
            flagUrl: flagUrl,
          };
        });
        
        setCircuits(formattedCircuits);
        setLoading(false);
      })
      .catch(error => {
        console.error("Could not fetch the circuit data:", error);
        setError("Failed to load circuit data. Please try again later.");
        setLoading(false);
      });
  }, []);

  return (
    <main>
      <h2>Circuits</h2>
      <div className="circuit-grid">
        {loading ? (
          <p>Loading circuits...</p>
        ) : error ? (
          <p style={{ color: 'red' }}>{error}</p>
        ) : (
          circuits.map((circuit, index) => (
            <CircuitCard 
              key={index}
              name={circuit.name}
              location={circuit.location}
              country={circuit.country}
              flagUrl={circuit.flagUrl}
            />
          ))
        )}
      </div>
    </main>
  );
}

export default Circuits;