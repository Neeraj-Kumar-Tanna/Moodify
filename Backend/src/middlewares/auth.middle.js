const redis = require("../config/cache");
const jwt = require("jsonwebtoken");

const authMiddleware = async(req ,res ,next)=>{
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "invalid token"
        })
    }

    const blacklisted = await redis.get(token);

    if(blacklisted){
        return res.status(403).json({
            message : "token not valid"
        })
    }

    try{
        const decode = jwt.verify(token , process.env.JWT_KEY);
        req.user = decode;
        next();
    }
    catch(err){
         return res.status(401).json({
            message : "invalid user"
        })
    }
}

module.exports = authMiddleware;