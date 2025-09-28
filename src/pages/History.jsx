import React, { useState, useEffect } from 'react';
import DriverStandingsTable from "../components/DriverStandingsTable";

function History() {
  const [selectedYear, setSelectedYear] = useState('2024');
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistoricalData = async () => {
      setLoading(true);
      setError(null);

      // The new API URL for historical data from Jolpica
      const apiUrl = `https://api.jolpi.ca/ergast/f1/${selectedYear}/driverStandings.json`;

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        // Extract and format the data from the Jolpica API response
        const driverStandings = data.MRData.StandingsTable.StandingsLists[0].DriverStandings;
        const formattedStandings = driverStandings.map(standing => ({
          name: `${standing.Driver.givenName} ${standing.Driver.familyName}`,
          points: standing.points
        }));

        setStandings(formattedStandings);
      } catch (e) {
        console.error("Could not fetch historical data:", e);
        setError("Failed to load historical data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistoricalData();
  }, [selectedYear]);

  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const years = [];
  const currentYear = new Date().getFullYear();
  for (let year = currentYear; year >= 1950; year--) {
    years.push(year.toString());
  }

  return (
    <main>
      <h2>Historical Driver Standings</h2>
      <div>
        <label htmlFor="year-select">Select a Year: </label>
        <select id="year-select" value={selectedYear} onChange={handleYearChange}>
          {years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading standings for {selectedYear}...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <DriverStandingsTable standingsData={standings} />
      )}
    </main>
  );
}

export default History;