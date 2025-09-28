import React, { useState, useEffect } from 'react';
import ConstructorCard from "../components/ConstructorCard";

function Constructors() {
  const [constructors, setConstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = 'http://localhost:3001/api/constructors';
    
    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setConstructors(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Could not fetch the constructor data:", error);
        setError("Failed to load constructor data. Please try again later.");
        setLoading(false);
      });
  }, []);

  return (
    <main>
      <h2>Constructors</h2>
      <div className="constructor-grid">
        {loading ? (
          <p>Loading constructors...</p>
        ) : error ? (
          <p style={{ color: 'red' }}>{error}</p>
        ) : (
          constructors.map((constructor, index) => (
            <ConstructorCard 
              key={index}
              name={constructor.name}
              nationality={constructor.nationality}
              points={constructor.points}
            />
          ))
        )}
      </div>
    </main>
  );
}

export default Constructors;