const express = require("express");

const router = express.Router();

const { studentsRoutes } = require("../modules/students/sudents-router.js");

router.use("/students", studentsRoutes);

module.exports = { v1Routes: router };


