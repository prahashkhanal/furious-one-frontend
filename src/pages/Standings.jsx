// src/pages/Standings.jsx
import React, { useState, useEffect } from 'react';
import DriverStandingsTable from "../components/DriverStandingsTable";
import ConstructorStandingsTable from "../components/ConstructorStandingsTable";

function Standings() {
  const [driverStandings, setDriverStandings] = useState([]);
  const [constructorStandings, setConstructorStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStandings = async () => {
      const driverApiUrl = 'http://localhost:3001/api/drivers';
      const constructorApiUrl = 'http://localhost:3001/api/constructors';

      try {
        const [driverResponse, constructorResponse] = await Promise.all([
          fetch(driverApiUrl),
          fetch(constructorApiUrl)
        ]);

        if (!driverResponse.ok || !constructorResponse.ok) {
          throw new Error("Failed to fetch one or more standings APIs.");
        }

        const driverData = await driverResponse.json();
        const constructorData = await constructorResponse.json();

        setDriverStandings(driverData);
        setConstructorStandings(constructorData);
        
        setLoading(false);
      } catch (e) {
        console.error("Could not fetch data:", e);
        setError("Failed to load standings data. Please try again later.");
        setLoading(false);
      }
    };

    fetchStandings();
  }, []);

  if (loading) {
    return <p>Loading standings...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return (
    <main>
      <h1>Current Standings</h1>
      <DriverStandingsTable standingsData={driverStandings} />
      <hr />
      <ConstructorStandingsTable standingsData={constructorStandings} />
    </main>
  );
}

export default Standings;