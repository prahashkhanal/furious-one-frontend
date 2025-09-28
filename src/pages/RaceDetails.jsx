// src/pages/RaceDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import countryCodeMapping from "../countryCodeMapping"; // Assuming you have this

// Helper to convert UTC time to user's local time
const toLocalTime = (utcDateString) => {
  if (!utcDateString) return 'N/A';
  try {
    const date = new Date(utcDateString);
    if (isNaN(date.getTime())) { // Check for invalid date
      return utcDateString; // Return original if invalid
    }
    return date.toLocaleString(); // Uses user's local timezone
  } catch (error) {
    console.error("Error converting to local time:", error);
    return utcDateString;
  }
};


function RaceDetails() {
  const { year, round } = useParams();
  const [raceData, setRaceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRaceDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`http://localhost:3001/api/race/${year}/${round}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setRaceData(data);
      } catch (e) {
        console.error("Failed to fetch race details:", e);
        setError("Failed to load race details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchRaceDetails();
  }, [year, round]);

  if (loading) {
    return <main><p>Loading race details...</p></main>;
  }

  if (error) {
    return <main><p style={{ color: 'red' }}>{error}</p></main>;
  }

  if (!raceData) {
    return <main><p>No race data found.</p></main>;
  }

  const flagUrl = raceData.country && countryCodeMapping[raceData.country] 
    ? `https://flagcdn.com/w40/${countryCodeMapping[raceData.country]}.png` 
    : null;

  return (
    <main>
      <section className="race-details-section">
        <h2 className="race-details-title">{raceData.raceName} {year}</h2>
        {flagUrl && <img src={flagUrl} alt={`${raceData.country} Flag`} className="race-flag" />}
        <p className="race-details-info"><strong>Circuit:</strong> {raceData.circuitName}, {raceData.locality}, {raceData.country}</p>
        <p className="race-details-info"><strong>Date:</strong> {new Date(raceData.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        {raceData.status === 'completed' && raceData.results ? (
          <>
            <h3>Race Results</h3>
            <table className="race-results-table">
              <thead>
                <tr>
                  <th>Pos</th>
                  <th>Driver</th>
                  <th>Constructor</th>
                  <th>Laps</th>
                  <th>Grid</th>
                  <th>Time/Status</th>
                  <th>Points</th>
                </tr>
              </thead>
              <tbody>
                {raceData.results.map((result, index) => (
                  <tr key={index}>
                    <td>{result.position}</td>
                    <td>{result.driver}</td>
                    <td>{result.constructor}</td>
                    <td>{result.laps}</td>
                    <td>{result.grid}</td>
                    <td>{result.time === 'N/A' && result.status ? result.status : result.time}</td>
                    <td>{result.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <>
            <h3>Race Weekend Schedule</h3>
            <table className="race-schedule-table">
              <thead>
                <tr>
                  <th>Session</th>
                  <th>Local Time (Circuit)</th>
                  <th>Your Local Time</th>
                </tr>
              </thead>
              <tbody>
                {raceData.sessions && Object.entries(raceData.sessions)
                  .filter(([, time]) => time !== null) // Only show sessions that exist
                  .map(([sessionName, utcDateTime]) => (
                    <tr key={sessionName}>
                      <td>{sessionName.toUpperCase().replace('FP', 'Free Practice ')}</td>
                      <td>{new Date(utcDateTime).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' })}</td>
                      <td>{toLocalTime(utcDateTime)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
            <p className="race-details-info">Times shown are in the circuit's local timezone and your detected local timezone.</p>
          </>
        )}
      </section>
    </main>
  );
}

export default RaceDetails;