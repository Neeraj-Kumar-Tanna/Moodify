const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json())
app.use(cookieParser())



const AuthRoute = require("./routes/auth.route");

app.use("/api/auth" , AuthRoute);


module.exports = app