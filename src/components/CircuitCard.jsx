import React from 'react';

function CircuitCard({ name, location, country }) {
  return (
    <div className="circuit-card">
      <h3>{name}</h3>
      <p>Location: {location}</p>
      <p>Country: {country}</p>
    </div>
  );
}

export default CircuitCard;