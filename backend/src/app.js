const express = require("express");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const { v1Routes } = require("./routes/v1");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/test", (req, res) => {
console.log("TEST ROUTE HIT");
res.status(200).send("WORKING");
});

app.use("/api/v1", v1Routes);

module.exports = { app };
