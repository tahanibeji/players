import Player from "./Player";
import players from "./Players";

function PlayersList(props) {
  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">FIFA Player Cards</h1>
      <div className="d-flex flex-wrap justify-content-center gap-4">
        {players.map((player) => (
          <Player key={player.name} {...player} />
        ))}
      </div>
    </div>
  );
}

export default PlayersList;