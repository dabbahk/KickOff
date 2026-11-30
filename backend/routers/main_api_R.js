const express = require("express");
const leagues_R = require("./leagues_R");

const router = express.Router();

router.get("/", (req, res) => {
    res.send("Welcome to KickOff API Router");
});

router.use("/leagues", leagues_R);

module.exports = router;