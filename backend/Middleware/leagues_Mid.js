
let leaguesCache = null;
let lastFetch = 0;

const CACHE_TIME = 60 * 60 * 1000;

const GetLeagues = async (req, res) => {
    try {
        if (leaguesCache !== null &&
            Date.now() - lastFetch < CACHE_TIME) {

            console.log("Leagues from Cache");
            return res.json(leaguesCache);
        }

        const response = await fetch(
            "https://v3.football.api-sports.io/leagues",
            {
                headers: {
                    "x-apisports-key": process.env.API_FOOTBALL_KEY
                }
            }
        );

        const data = await response.json();

        if (!response.ok || Object.keys(data.errors).length > 0) {
            return res.status(502).json({
                message: "API-Football error"
            });
        }

        const leagueIds = [39, 140, 135, 78, 61, 2];

        const leagues = data.response
            .filter(item => leagueIds.includes(item.league.id))
            .map(item => ({
                id: item.league.id,
                name: item.league.name,
                type: item.league.type,
                logo: item.league.logo,
                country: item.country.name
            }));

        leaguesCache = leagues;
        lastFetch = Date.now();

        console.log("Leagues from API-Football");

        res.json(leagues);
    }
    catch (error) {
        res.status(500).json({
            message: "Error fetching leagues"
        });
    }
};

module.exports = { GetLeagues };
