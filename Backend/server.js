require("dotenv").config();

const app = require("./src/app");
const connectToDB = require("./src/config/database");

connectToDB();

app.listen(process.env.PORT , ()=>{
    console.log("running on port 3000");
})