require("dotenv").config();

const dns = require("node:dns")
dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

const app = require("./src/app");
const connectToDB = require("./src/config/database");

connectToDB();

app.listen(process.env.PORT , ()=>{
    console.log("running on port 3000");
})