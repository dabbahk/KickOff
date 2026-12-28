
const playersCache = new Map();
const CACHE_TIME = 60 * 60 * 1000;

const GetPlayers = async (req, res) => {
    try {
        const teamId = req.params.teamId;
        const season = req.query.season || "2024";

        const cacheKey = `${teamId}-${season}`;
        const cached = playersCache.get(cacheKey);

        if (cached && Date.now() - cached.time < CACHE_TIME) {
            console.log("Players from Cache:", cacheKey);
            return res.json(cached.data);
        }

        let allPlayers = [];
        let totalPages = 1;

        for (let page = 1; page <= totalPages; page++) {

            const response = await fetch(
                `https://v3.football.api-sports.io/players?team=${encodeURIComponent(teamId)}&season=${encodeURIComponent(season)}&page=${page}`,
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

            totalPages = Math.min(data.paging.total, 3);

            const players = data.response.map(item => {

                const stats = item.statistics.find(
                    stat => stat.team.id === Number(teamId)
                );

                return {
                    id: item.player.id,
                    name: item.player.name,
                    age: item.player.age,
                    nationality: item.player.nationality,
                    photo: item.player.photo,
                    position: stats?.games?.position,
                    number: stats?.games?.number
                };
            });

            allPlayers = allPlayers.concat(players);
        }

        playersCache.set(cacheKey, {
            data: allPlayers,
            time: Date.now()
        });

        console.log("Players from API-Football:", cacheKey);

        res.json(allPlayers);
    }
    catch (error) {
        res.status(500).json({
            message: "Error fetching players"
        });
    }
};

module.exports = { GetPlayers };
