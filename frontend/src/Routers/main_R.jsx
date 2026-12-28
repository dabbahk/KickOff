
import { createBrowserRouter, useParams } from "react-router";

import AppLayout from "../LayOut/AppLayout";
import LeaguesList from "../_Features/Leagues/LeaguesList";
import TeamsList from "../_Features/Teams/TeamsList";

function TeamsPage() {
    const { leagueId } = useParams();

    return <TeamsList key={leagueId} leagueId={leagueId} />;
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
            }
        ]
    }
]);

export default router;
