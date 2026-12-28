
const teamsCache = new Map();

const CACHE_TIME = 60 * 60 * 1000;

const GetTeams = async (req, res) => {
    try {
        const leagueId = req.params.leagueId;
        const season = req.query.season || "2024";

        const cacheKey = `${leagueId}-${season}`;
        const cached = teamsCache.get(cacheKey);

        if (cached && Date.now() - cached.time < CACHE_TIME) {
            console.log("Teams from Cache:", cacheKey);
            return res.json(cached.data);
        }

        const response = await fetch(
            `https://v3.football.api-sports.io/teams?league=${encodeURIComponent(leagueId)}&season=${encodeURIComponent(season)}`,
            {
                headers: {
                    "x-apisports-key": process.env.API_FOOTBALL_KEY
                }
            }
        );

        const data = await response.json();

        if (!response.ok || Object.keys(data.errors).length > 0) {
            return res.status(502).json({
                message: "API-Football error",
                errors: data.errors
            });
        }

        const teams = data.response.map(item => ({
            id: item.team.id,
            name: item.team.name,
            country: item.team.country,
            logo: item.team.logo,
            founded: item.team.founded,
            stadium: item.venue.name,
            city: item.venue.city,
            capacity: item.venue.capacity,
            stadiumImage: item.venue.image
        }));

        teamsCache.set(cacheKey, {
            data: teams,
            time: Date.now()
        });

        console.log("Teams from API-Football:", cacheKey);

        res.json(teams);
    }
    catch (error) {
        res.status(500).json({
            message: "Error fetching teams"
        });
    }
};

module.exports = { GetTeams };
