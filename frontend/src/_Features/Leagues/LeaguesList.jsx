
import { useState, useEffect } from "react";
import { GetLeagues } from "./apiLeagues";

function LeaguesList() {

    const [leagues, setLeagues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        GetLeagues()
            .then(data => setLeagues(data))
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (error) {
        return <h2>Error loading leagues</h2>;
    }

    return (
        <div>
            <h2>Football Leagues</h2>

            {leagues.map(league => (
                <div key={league.id}>
                    <img src={league.logo} alt={league.name} width="80" />
                    <h3>{league.name}</h3>
                    <p>{league.country}</p>
                </div>
            ))}
        </div>
    );
}

export default LeaguesList;
