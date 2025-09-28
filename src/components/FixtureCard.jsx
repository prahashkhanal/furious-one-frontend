// src/components/FixtureCard.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

function FixtureCard({ round, raceName, circuitName, date, flagUrl, year }) { // Add 'year' prop
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link to={`/race/${year}/${round}`} className="fixture-link"> {/* Link to race details page */}
      <div className="fixture-card card"> {/* Add 'card' class for global styling */}
        {flagUrl && <img src={flagUrl} alt={`${raceName} Flag`} className="flag-icon" />}
        <h3>Round {round}: {raceName}</h3>
        <p><strong>Circuit:</strong> {circuitName}</p>
        <p><strong>Date:</strong> {formattedDate}</p>
        {/* You could add a button here, or make the whole card clickable */}
        <button className="view-details-btn">View Details</button>
      </div>
    </Link>
  );
}

export default FixtureCard;