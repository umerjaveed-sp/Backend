const express = require("express");

const authRouter = require("./routes/auth.routes.js");

const app = express();

app.use("/api/auth", authRouter);

// POST /api/auth/register

router.post("/register");
module.exports = app;
