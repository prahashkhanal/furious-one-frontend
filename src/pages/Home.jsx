// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import driverImages from '../driverImages';
import teamLogos from '../teamLogos';
import './home.css';

function Home() {
  const [champion, setChampion] = useState(null);
  const [constructorChampion, setConstructorChampion] = useState(null);
  const [nextRace, setNextRace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      // New API URLs pointing to your local backend
      const driverApiUrl = 'http://localhost:3001/api/drivers';
      const constructorApiUrl = 'http://localhost:3001/api/constructors';
      const scheduleApiUrl = 'http://localhost:3001/api/fixtures';

      try {
        const [driverResponse, constructorResponse, scheduleResponse] = await Promise.all([
          fetch(driverApiUrl),
          fetch(constructorApiUrl),
          fetch(scheduleApiUrl),
        ]);

        if (!driverResponse.ok || !constructorResponse.ok || !scheduleResponse.ok) {
          throw new Error("Failed to fetch all necessary data.");
        }

        const driverData = await driverResponse.json();
        const constructorData = await constructorResponse.json();
        const scheduleData = await scheduleResponse.json();

        // Get the top driver
        const topDriver = driverData[0];
        setChampion(topDriver);

        // Get the top constructor
        const topConstructor = constructorData[0];
        setConstructorChampion(topConstructor);

        // Get the next race
        const now = new Date();
        const upcomingRace = scheduleData.find(race => new Date(race.date) > now);
        setNextRace(upcomingRace);

        setLoading(false);
      } catch (e) {
        console.error("Could not fetch home page data:", e);
        setError("Failed to load home page data. Please try again later.");
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return <p className="loading-message">Loading home page data...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }
  
  return (
    <main className="home-container">
      <h1 className="home-title">Welcome to Furious One!</h1>
      <p className="home-subtitle">Your ultimate destination for live Formula 1 data and history.</p>

      <div className="home-dashboard">
        {champion && (
          <div className="dashboard-card champion-card">
            <div className="card-header">
              <h3>Current Driver's Champion</h3>
              {teamLogos[champion.team] && (
                <img 
                  src={teamLogos[champion.team]} 
                  alt={`${champion.team} logo`} 
                  className="team-logo"
                />
              )}
            </div>
            <img 
              src={driverImages[champion.name]} 
              alt={champion.name} 
              className="champion-image"
            />
            <p className="champion-name">{champion.name}</p>
            <p className="champion-team">{champion.team}</p>
          </div>
        )}

        {constructorChampion && (
          <div className="dashboard-card constructor-card">
            <h3>Current Constructor's Champion</h3>
            {teamLogos[constructorChampion.name] && (
              <img 
                src={teamLogos[constructorChampion.name]} 
                alt={`${constructorChampion.name} logo`} 
                className="constructor-logo"
              />
            )}
            <p className="constructor-name">{constructorChampion.name}</p>
            <p className="constructor-points">{constructorChampion.points} Points</p>
          </div>
        )}

        <div className="dashboard-card next-race-card">
          <h3>Next Race</h3>
          {nextRace ? (
            <>
              <p className="next-race-name">{nextRace.raceName}</p>
              <p className="next-race-circuit">{nextRace.Circuit?.circuitName}</p>
              <p className="next-race-date">Date: {new Date(nextRace.date).toLocaleDateString()}</p>
            </>
          ) : (
            <p>Season has concluded!</p>
          )}
        </div>
      </div>
    </main>
  );
}

export default Home;