const jwt = require("jsonwebtoken");
const userModel = require("../model/userModel");
const bcrypt = require("bcrypt");
const redis = require("../config/cache");



/* 
    to register user
    /api/auth/register
*/
const registerCtrl = async (req , res)=>{
    const {username , email , password} = req.body;

    const doesUserExist = await userModel.findOne({
        $or : [ { username }, { email } ]
    });

    if(doesUserExist){
        return res.status(409).json({ message : "user already exist" })
    }

    const user = await userModel.create({
        username,
        email,
        password,
    });

    const token = jwt.sign({
            "username" : username,
            "email" : email
        }, 
        process.env.JWT_KEY,
        {
            expiresIn : "2d",
        }
    )

    res.cookie("token" , token);

    res.status(201).json({
        message : "user created",
        user
    })
}


/* 
    to login user
    /api/auth/login
*/
const loginCtrl = async (req ,res)=>{
    const {username , email, password} = req.body;

    if(!username && !email){
        return res.status(400).json({
            message : "enter username or email"
        })
    }

    if(!password){
        return res.status(400).json({
            message : "enter passwrod"
        })
    }

    const doesUserExist = await userModel.findOne({
        $or : [
            {username},
            {email}
        ]
    }).select("+password");

    if(!doesUserExist){
        return res.status(400).json({
            message : "invalid creditials"
        })
    }

    const isCorrectPassword = await bcrypt.compare(
        password , 
        doesUserExist.password
    );

    if(!isCorrectPassword){
        return res.status(401).json({
            message : "wrong password"
        })
    }

    const token = jwt.sign({
            "username" : doesUserExist.username , 
            "email" : doesUserExist.email,
        },
        process.env.JWT_KEY,
        {
            expiresIn : "2d"
        }
    );

    res.cookie("token" , token);

    res.status(200).json({
        message : "user login successful",
        doesUserExist
    })
}


/* 
    logout the user
    /api/auth/logout
*/
const logoutCtrl = async (req , res)=>{
    const token = req.cookies.token;

    if(!token){
        return res.status(404).json({
            message : "token not available"
        })
    }

    redis.set(token , Date.now().toString() , "EX" , 60*60);

    res.clearCookie("token");

    res.status(200).json({
        message : "user logout successful"
    });
}

/* 
    get-me (get user data);
*/
const getmeCtrl = async (req , res)=>{
    const username = req.user.username;

    const user = await userModel.findOne({
        "username" : username,
    });

    res.status(400).json({
        message : "hellooo",
        user,
    })
}

module.exports = {
    registerCtrl,
    loginCtrl,
    logoutCtrl,
    getmeCtrl
}