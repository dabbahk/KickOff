
import { createBrowserRouter, useParams } from "react-router";

import AppLayout from "../LayOut/AppLayout";
import LeaguesList from "../_Features/Leagues/LeaguesList";
import TeamsList from "../_Features/Teams/TeamsList";
import PlayersList from "../_Features/Players/PlayersList";

function TeamsPage() {
    const { leagueId } = useParams();

    return <TeamsList key={leagueId} leagueId={leagueId} />;
}

function PlayersPage() {
    const { teamId } = useParams();

    return <PlayersList key={teamId} teamId={teamId} />;
}

const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            {
                path: "/",
                element: <LeaguesList />
            },
            {
                path: "/teams/:leagueId",
                element: <TeamsPage />
            },
            {
                path: "/players/:teamId",
                element: <PlayersPage />
            }
        ]
    }
]);

export default router;
