export const GetTeams = async (leagueId, season = 2024) => {

    const response = await fetch(
        `http://localhost:7465/api/teams/${leagueId}?season=${season}`
    );

    if (!response.ok) {
        throw new Error("Error fetching teams");
    }

    return await response.json();
};