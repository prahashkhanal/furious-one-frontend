import "./DriverCard.css"; // optional styling

function DriverCard({ name, team, points, image }) {
  return (
    <div className="driver-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p><strong>Team:</strong> {team}</p>
      <p><strong>Points:</strong> {points}</p>
    </div>
  );
}

export default DriverCard;
