const Redis = require("ioredis").default

const redis = new Redis({
    host : process.env.REDIS_HOST,
    port : process.env.REDIS_PORT,
    password : process.env.REDIS_PASSWORD, 
});

redis.on("connect" , ()=>{
    console.log("connected to redis");
})

redis.on("error" , ()=>{
    console.log("Error in connecting to Redis");
})

module.exports = redis;