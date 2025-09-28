import React from 'react';

function ConstructorStandingsTable({ standingsData }) {
  return (
    <div className="standings-table">
      <h3>Constructor Standings</h3>
      <table>
        <thead>
          <tr>
            <th>Position</th>
            <th>Constructor</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {standingsData.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ConstructorStandingsTable;