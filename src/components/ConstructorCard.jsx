import React from 'react';

function ConstructorCard({ name, nationality, points }) {
  return (
    <div className="constructor-card">
      <h3>{name}</h3>
      <p>Nationality: {nationality}</p>
      <p>Points: {points}</p>
    </div>
  );
}

export default ConstructorCard;