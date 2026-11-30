const express = require("express");
const leagues_Mid = require("../Middleware/leagues_Mid");

const router = express.Router();

router.get("/", leagues_Mid.GetLeagues);

module.exports = router;