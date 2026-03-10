const express = require("express");

const authRouter = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");
const router = require("./routes/auth.routes");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);

// POST /api/auth/register

router.post("/register");
module.exports = app;
