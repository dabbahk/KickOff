import { Link } from "react-router";
import { useState, useEffect } from "react";
import { GetTeams } from "./apiTeams";

function TeamsList({ leagueId }) {

    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        GetTeams(leagueId)
            .then(data => setTeams(data))
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, [leagueId]);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (error) {
        return <h2>Error loading teams</h2>;
    }

   return (
    <div>
        <h2>Football Teams</h2>
        <p>Season 2024/2025</p>

        <div className="leagues-container">
            {teams.map(team => (
                <Link
                    to={`/players/${team.id}`}
                    className="league-card"
                    key={team.id}
                >
                    <img src={team.logo} alt={team.name} />
                    <h3>{team.name}</h3>
                    <p>{team.country}</p>
                </Link>
            ))}
        </div>
    </div>
);
}

export default TeamsList;
