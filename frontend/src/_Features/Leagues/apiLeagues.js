export const GetLeagues = async () => {
    const response = await fetch(
        "http://localhost:7465/api/leagues"
    );

    if (!response.ok) {
        throw new Error("Error fetching leagues");
    }

    return await response.json();
};