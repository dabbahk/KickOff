const express = require("express");
const players_Mid = require("../Middleware/players_Mid");

const router = express.Router();

router.get("/:teamId", players_Mid.GetPlayers);

module.exports = router;