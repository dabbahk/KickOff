
import { useState, useEffect } from "react";
import { GetPlayers } from "./apiPlayers";

function PlayersList({ teamId }) {

    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        GetPlayers(teamId)
            .then(data => setPlayers(data))
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, [teamId]);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (error) {
        return <h2>Error loading players</h2>;
    }

    return (
        <div>
            <h2>Football Players</h2>
            <p>Season 2024/2025</p>
            <p>Up to 60 results - Free API Plan</p>

            <div className="leagues-container">
                {players.map(player => (
                    <div className="league-card" key={player.id}>
                        <img src={player.photo} alt={player.name} />
                        <h3>{player.name}</h3>
                        <p>Age: {player.age}</p>
                        <p>{player.nationality}</p>
                        <p>{player.position}</p>
                        <p>Number: {player.number ?? "N/A"}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PlayersList;
