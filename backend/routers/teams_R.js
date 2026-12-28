const express = require("express");
const teams_Mid = require("../Middleware/teams_Mid");

const router = express.Router();

router.get("/:leagueId", teams_Mid.GetTeams);

module.exports = router;