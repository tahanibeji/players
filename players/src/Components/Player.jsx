
const placeholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">' +
      '<rect width="300" height="300" fill="#ced4da"/>' +
      '<text x="150" y="158" font-size="24" text-anchor="middle">No photo</text>' +
      "</svg>"
  );

function Player({
  name = "Unknown player",
  team = "No team",
  nationality = "Unknown",
  number = 0,
  age = "N/A",
  image = placeholder,
}) {
  const cardStyle = {
    width: "18rem",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 6px 16px rgba(0, 0, 0, 0.15)",
  };

  const imageStyle = {
    height: "300px",
    objectFit: "cover",
    objectPosition: "top",
  };

  const titleStyle = {
    fontWeight: "bold",
    textAlign: "center",
  };

  return (
    <div className="card" style={cardStyle}>
      <img src={image} className="card-img-top" alt={name} style={imageStyle} />
      <div className="card-body">
        <h5 className="card-title" style={titleStyle}>{name}</h5>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">Team: {team}</li>
          <li className="list-group-item">Nationality: {nationality}</li>
          <li className="list-group-item">Jersey number: {number}</li>
          <li className="list-group-item">Age: {age}</li>
        </ul>
      </div>
    </div>
  );
}

export default Player;