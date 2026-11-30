require("dotenv").config();

console.log("API Key loaded:", !!process.env.API_FOOTBALL_KEY);

const express = require("express");
const main_api_R = require("./routers/main_api_R");

const app = express();
const PORT = 7465;

app.use(express.json());

app.use("/api", main_api_R);

app.get("/", (req, res) => {
    res.send("Welcome to KickOff API");
});

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});