export const GetPlayers = async (teamId, season = 2024) => {

    const response = await fetch(
        `http://localhost:7465/api/players/${teamId}?season=${season}`
    );

    if (!response.ok) {
        throw new Error("Error fetching players");
    }

    return await response.json();
};