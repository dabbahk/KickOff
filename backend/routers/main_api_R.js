const express = require("express");
const leagues_R = require("./leagues_R");
const teams_R = require("./teams_R");
const players_R = require("./players_R");

const router = express.Router();

router.get("/", (req, res) => {
    res.send("Welcome to KickOff API Router");
});

router.use("/leagues", leagues_R);

router.use("/teams", teams_R);

router.use("/players", players_R);

module.exports = router;